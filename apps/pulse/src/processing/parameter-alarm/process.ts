import { anomalyDetectionRepository } from "./anomaly/respository"
import { TbmParameterValues } from "../../types"
import type { CreateParameterAlarmInput } from "@workspace/tbm-core/parameter"
import { evaluateThresholds } from "./threshold"
import { processParameterAnomalies } from "./anomaly"
import { pulseEventBus } from "../../notification/event-bus"
import { TbmRealtimeContext } from "../../context"
import { parameterStateStore } from "../../realtime/parameter-state"
import { toFiniteNumber } from "../../utils/math"
import { parameterAlarmRepository } from "./repository"

export interface ProcessParameterAlarmsInput {
  context: TbmRealtimeContext
  values: TbmParameterValues
  ringNo: number
  chainage: number | null
  sampledAt: string
}

export async function processParameterAlarms({
  context,
  values,
  ringNo,
  chainage,
  sampledAt,
}: ProcessParameterAlarmsInput): Promise<void> {
  //console.log("[Pulse][Alarm] Processing parameter alarms for TBM", context.assignment.tbm_code)
  const { tbm_code: tbmCode } = context.assignment

  for (const parameter of Object.values(context.parameters)) {
    // console.log("[Pulse][Alarm] Processing parameter", parameter.code)
    // 1. 没有阈值规则，不参与报警
    if (!parameter.alarm?.rules) continue

    const parameterCode = parameter.code
    const value = toFiniteNumber(values[parameterCode])

    if (value === null) continue
    const minChangeValue = parameter.min_change_value ?? 0
    const maxReportIntervalMs = parameter.max_report_interval_ms ?? Infinity

    // 2. 校验并过滤参数
    const accepted = parameterStateStore.accept({
      tbmCode,
      parameterCode,
      value,
      ringNo,
      sampledAtMs: new Date(sampledAt).getTime(),
      minChangeValue,
      maxReportIntervalMs,
    })

    // console.log("[Pulse][Alarm] Parameter accepted:", accepted)

    if (!accepted) continue

    // 3. 阈值计算（纯计算，不写库）
    const alarm = evaluateThresholds(value, ringNo, parameter.alarm.rules)

    // console.log("[Pulse][Alarm] Alarm evaluated:", alarm)

    if (!alarm) continue

    // 4. 创建参数报警记录
    const input: CreateParameterAlarmInput = {
      tbm_code: tbmCode,
      assignment_id: context.assignment.id,
      parameter_code: parameterCode,

      severity: alarm.severity,
      rule_snapshot: alarm.rule,
      alarm_value: value,
      ring_no: ringNo,
      chainage: chainage,
      occurred_at: sampledAt,
      is_false_alarm: null,
    }

    const applyResult = await parameterAlarmRepository.create(input)
    // console.log("apply alarm ", applyResult)

    if (!applyResult) continue
    const alarmId = applyResult.id
    console.log("[Pulse][Alarm] Created", {
      alarmId,
      tbmCode: tbmCode,
      parameterCode,
      rule: alarm.rule,
      severity: alarm.severity,
      value: value,
      ringNo,
    })

    // 5. 异常检测

    const anomalyResults = parameter.anomaly?.rules.length
      ? await processParameterAnomalies(
          tbmCode,
          parameterCode,
          value,
          parameter.anomaly.rules,
          sampledAt
        )
      : []

    // console.log("[Pulse][Alarm] Anomaly results:", anomalyResults)

    // 提取所有可疑检测结果
    const suspiciousResults = anomalyResults.filter(
      (result) =>
        result.status === "suspicious" || result.status === "insufficient_data"
    )

    // 只要有一条规则判定可疑，就认为当前报警可疑
    if (suspiciousResults.length > 0) {
      // 保存所有命中的可疑规则
      for (const result of suspiciousResults) {
        await anomalyDetectionRepository.create({
          tbm_code: tbmCode,
          parameter_code: parameterCode,
          ring_no: ringNo,
          sampled_at: sampledAt,
          anomaly_rule_id: result.ruleId!,
          current_value: value,
          sample_count: result.sampleCount,
          is_suspicious: true,
          review_status: "pending",
          reference_value: result.referenceValue!,
          deviation: result.deviation!,
        })
      }

      // 同一参数报警只发布一次可疑事件
      pulseEventBus.publish({
        type: "alarm.suspicious",
        assignment: context.assignment,
        parameter: parameter,
        alarmId,
        ringNo,
        chainage,
        tbmCode: input.tbm_code,
        parameterCode: input.parameter_code,
        value: input.alarm_value,
        rule: alarm.rule,
        severity: input.severity,
        occurredAt: input.occurred_at,
      })

      // 跳过正常报警，继续下一个参数
      continue
    }

    // 没有检测到可疑结果
    pulseEventBus.publish({
      type: "alarm.detected",
      assignment: context.assignment,
      parameter: parameter,
      alarmId,
      ringNo,
      chainage,
      tbmCode: input.tbm_code,
      parameterCode: input.parameter_code,
      value: input.alarm_value,
      rule: alarm.rule,
      severity: input.severity,
      occurredAt: input.occurred_at,
    })
  }
}
