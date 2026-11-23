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

  console.log("[Pulse][Alarm] Processing parameter alarms for TBM", context.assignment.tbm_code)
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
    const alarm = evaluateThresholds(
      value,
      ringNo,
      parameter.alarm.rules
    )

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
      is_false_alarm: null
    }

    const applyResult = await parameterAlarmRepository.create(input)
    console.log("apply alarm ", applyResult)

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

    console.log("[Pulse][Alarm] Anomaly results:", anomalyResults)

    // 6. 保存检测结果
    if (anomalyResults.length > 0) {
      for (const result of anomalyResults) {
        // 可以在这里对每个异常结果进行额外处理
        if (result.status === "suspicious") {
          await anomalyDetectionRepository.create({
            tbm_code: tbmCode,
            parameter_code: parameterCode,
            ring_no: ringNo,
            sampled_at: sampledAt,
            anomaly_rule_id: result.ruleId!,
            current_value: value,
            sample_count: result.sampleCount,
            is_suspicious: result.status === "suspicious",
            review_status: "pending",
            reference_value: result.referenceValue!,
            deviation: result.deviation!,

          })
          pulseEventBus.publish({
            type: "alarm.suspicious",
            assignment: context.assignment,
            parameter: context.parameters[parameterCode],
            alarmId: alarmId,
            ringNo: ringNo,
            chainage: chainage,
            tbmCode: input.tbm_code,
            parameterCode: input.parameter_code,
            value: input.alarm_value,
            rule: alarm.rule,
            severity: input.severity,
            occurredAt: input.occurred_at,
          })
          continue
        }
      }

    }

    pulseEventBus.publish({
      type: "alarm.detected",
      assignment: context.assignment,
      parameter: context.parameters[parameterCode],
      alarmId: alarmId,
      ringNo: ringNo,
      chainage: chainage,
      tbmCode: input.tbm_code,
      parameterCode: input.parameter_code,
      value: input.alarm_value,
      rule: alarm.rule,
      severity: input.severity,
      occurredAt: input.occurred_at,
    })








  }
}

