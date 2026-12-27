import { anomalyDetectionRepository } from "./anomaly/respository"
import { TbmParameterValues } from "../../types"
import type { CreateParameterAlarmInput } from "@workspace/tbm-core/parameter"
import type { ParameterAlarmResult } from "../alarm/types"
import { evaluateThresholds } from "./threshold"
import { ParameterAnomalyResult, processParameterAnomalies } from "./anomaly"
import { pulseEventBus } from "../../notification/event-bus"
import { TbmRealtimeContext } from "../../context"
import { parameterStateStore } from "../../realtime/parameter-state"
import { toFiniteNumber } from "../../utils/math"
import { parameterAlarmRepository } from "./repository"
import { processParameterAnomaly } from "./anomaly"

export interface ProcessGuidanceAlarmsInput {
  context: TbmRealtimeContext
  values: TbmParameterValues
  ringNo: number
  chainage: number | null
  sampledAt: string
}

import { GUIDANCE_PARAMETER_CODES } from "./constants"
import { flattenThresholdRules } from "../alarm/utils"
import { evaluateParameterAlarm } from "../alarm/evaluator"

export async function processGuidanceAlarms({
  context,
  values,
  ringNo,
  chainage,
  sampledAt,
}: ProcessGuidanceAlarmsInput): Promise<void> {

const alarmResults: ParameterAlarmResult[] = []
const anomalyResults: ParameterAnomalyResult[] = []


for (const parameterCode of GUIDANCE_PARAMETER_CODES) {
  const parameter = context.parameters[parameterCode]
  const value = values[parameterCode]

  if (
    !parameter ||
    typeof value !== "number" ||
    !Number.isFinite(value)
  ) {
    continue
  }

  // 1. 数据质量检测
  const anomaly = processParameterAnomaly({
    assignmentId: context.assignment.id,
    parameterCode,
    value,
    sampledAt,
  })

  // 2. 获取适用的报警规则
  const rules = flattenThresholdRules(
    parameter.alarm?.rules ?? {}
  ).filter(
    (rule) =>
      (rule.start_ring === null ||
        ringNo >= rule.start_ring) &&
      (rule.end_ring === null ||
        ringNo <= rule.end_ring)
  )

  // 3. 可疑数据进入异常处理流程
  if (
    anomaly?.status === "suspicious" ||
    anomaly?.status === "persistent"
  ) {
    anomalyResults.push(anomaly)

    // 保存异常记录
    // 更新活动异常状态

    // 必要的安全阈值检测及持续异常升级
    // 不进入普通报警处理流程

    continue
  }

  // 4. 常规阈值计算
  const alarm = evaluateParameterAlarm({
    parameterCode,
    value,
    rules,
  })

  alarmResults.push(alarm)

  // 5. 如果超限，保存参数报警记录
}

// 6. 汇总四个参数

// 7. 生成导向组合通知

  // 7. 保存参数报警记录
  const input: CreateParameterAlarmInput = {
    tbm_code: context.assignment.tbm_code,
    assignment_id: context.assignment.id,
    parameter_code: code,

    severity: result.severity,
    rule_snapshot: matchedRule,
    alarm_value: value,

    ring_no: ringNo,
    chainage,
    occurred_at: sampledAt,

    is_false_alarm: null,
  }

  await parameterAlarmRepository.create(input)
}

// 8. 获取所有超限参数
const exceededResults = results.filter(
  (result) => result.isExceeded
)

// 9. 执行数据可信度检测及异常状态维护

// 10. 组合导向报警事件

// 11. 根据通知策略发送通知

    // 4. 创建参数报警记录
    const input: CreateParameterAlarmInput = {
      tbm_code: context.assignment.tbm_code,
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
      tbmCode: context.assignment.tbm_code,
      parameterCode,
      rule: alarm.rule,
      severity: alarm.severity,
      value: value,
      ringNo,
    })

    // 5. 异常检测

    const anomalyResults = parameter.anomaly?.rules.length
      ? await processParameterAnomalies(
          context.assignment.tbm_code,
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
          tbm_code: context.assignment.tbm_code,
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



