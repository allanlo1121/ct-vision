
import { TbmParameterValues } from "../../types"
import { toNumber } from "../../utils"
import { TbmPhaseType } from "@workspace/tbm/runtime"
import { evaluateThresholds } from "./evaluate-threshold"
import { parameterAlarmRepository } from "./repository"
import { thresholdRuleSchema } from "@workspace/tbm/parameter"
import { notificationEventRepository } from "../../notification"

import type { TbmAssignmentContext } from "@workspace/tbm/tbm"
import type { CreateParameterAlarmInput, ThresholdRulesByParameter } from "@workspace/tbm/parameter"
import { pulseEventBus } from "../../notification/event-bus"


export interface ProcessAlarmInput {
  assignment: TbmAssignmentContext
  rules: ThresholdRulesByParameter
  values: TbmParameterValues

  ringNo: number
  chainage: number | null
  phaseType: TbmPhaseType
  sampledAt: string
}

export async function processAlarm({
  assignment,
  rules,
  values,
  ringNo,
  chainage,
  phaseType,
  sampledAt,
}: ProcessAlarmInput): Promise<void> {
  // 1. 参数阀值计算

  const { tbm_code, id } = assignment

  // 2. 遍历所有配置阈值的参数
  for (const [parameterCode, parameterRules] of Object.entries(rules)) {
    // 获取参数实时值
    const value = toNumber(values[parameterCode])

    // 参数缺失或无效，不进行报警计算
    if (value === null) continue

    // 3. 计算最高命中报警等级
    const alarmResult = evaluateThresholds(value, ringNo, parameterRules)

    // console.log("evaluateParameterThreshold", result)

    if (!alarmResult) continue

    const input: CreateParameterAlarmInput = {
      tbm_code,
      assignment_id: id,
      parameter_code: parameterCode,

      severity: alarmResult.severity,
      rule_snapshot: thresholdRuleSchema.parse(alarmResult.rule),

      alarm_value: value,
      ring_no: ringNo,
      chainage,
      occurred_at: sampledAt,
      is_false_alarm: null
    }

    // console.log("input", input)

    // 4. 写入数据库
    const applyResult = await parameterAlarmRepository.create(input)
    // console.log("apply alarm ", applyResult)

    if (!applyResult) continue
    const alarmId = applyResult.id
    console.log("[Pulse][Alarm] Created", {
      alarmId,
      tbmCode: tbm_code,
      parameterCode,
      rule: alarmResult.rule,
      severity: alarmResult.severity,
      value: value,
      ringNo,
      chainage,
    })

    // 报警事件

    pulseEventBus.publish({
      type: "alarm.detected",
      assignment: assignment,
      alarmId: alarmId,
      tbmCode: input.tbm_code,
      parameterCode: input.parameter_code,
      value: input.alarm_value,
      rule: alarmResult.rule,
      severity: input.severity,
      occurredAt: input.occurred_at,
    })



    // const payload = {
    //   tbm_code: input.tbm_code,
    //   tbm_name: assignment.tbm_name!,
    //   project_name: assignment.project_name!,
    //   tunnel_id: assignment.tunnel_id,
    //   tunnel_name: assignment.tunnel_name!,

    //   parameter_code: input.parameter_code,

    //   alarm_value: roundParameterValue(value, alarmResult.rule.digits),
    //   ring_no: input.ring_no,
    //   chainage: input.chainage,
    // } satisfies ParameterAlarmPayload

    //   await notificationEventRepository.create({
    //     source_type_code: "parameter",
    //     source_id: String(alarmId),
    //     event_type_code: alarmResult.rule.subsystem_code,
    //     level: toNotificationLevel(alarmResult.severityCode as AlertSeverityCode),
    //     organization_id: assignment.organization_id,
    //     project_id: assignment.project_id,
    //     occurred_at: input.occurred_at,
    //     payload: payload,
    //     processed_at: null,
    //     retry_count: 0,
    //     processing_error: null
    //   })

    //   console.log("[Pulse][Notification] Created", {
    //     alarmId,
    //     tbmCode: tbm_code,
    //     parameterCode,
    //     ringNo,
    //   })
    // }

  }

}