import type {
  CreateParameterAlarmInput,
  Severity,
} from "@workspace/tbm-core/parameter"

import type { TbmParameterValues } from "../../types"
import type { TbmRealtimeContext } from "../../context"
import type { ParameterAlarmResult } from "../alarm/types"

import { parameterAnomalyRepository } from "./anomaly/respository"
import { parameterAlarmRepository } from "../parameter-alarm/repository"

import { type ParameterAnomalyResult, processParameterAnomaly } from "./anomaly"
import { pulseEventBus } from "../../notification/event-bus"
import { parameterHistoryStore } from "./anomaly/history-store"
import { GUIDANCE_PARAMETER_CODES } from "./constants"

import { flattenThresholdRules } from "../alarm/utils"
import { evaluateParameterAlarm } from "../alarm/evaluator"

export interface ProcessGuidanceAlarmsInput {
  context: TbmRealtimeContext
  values: TbmParameterValues
  ringNo: number
  chainage: number | null
  sampledAt: string
}

export async function processGuidanceAlarms({
  context,
  values,
  ringNo,
  chainage,
  sampledAt,
}: ProcessGuidanceAlarmsInput): Promise<void> {
  const { tbm_code: tbmCode, id: assignmentId } = context.assignment

  if (!Number.isFinite(Date.parse(sampledAt))) return

  // --------------------------------------------------
  // 1. 获取导向参数及有效采样值
  // --------------------------------------------------

  const parameterCodes = GUIDANCE_PARAMETER_CODES.filter(
    (code) => context.parameters[code] != null
  )

  const validParameters = parameterCodes.flatMap((parameterCode) => {
    const parameter = context.parameters[parameterCode]
    const value = values[parameterCode]

    if (!parameter || typeof value !== "number" || !Number.isFinite(value)) {
      return []
    }

    return [{ parameterCode, parameter, value }]
  })

  if (validParameters.length === 0) return

  const guidanceValues = Object.fromEntries(
    GUIDANCE_PARAMETER_CODES.map((code) => [code, values[code] ?? null])
  )

  // 公共事件数据
  const eventContext = {
    tbmCode,
    assignmentId,
    ringNo,
    chainage,
    sampledAt,
    values: guidanceValues,
  }

  // TODO: 独立执行严重安全超限检测
  // 不受数据质量、基线不足及观察期影响

  // --------------------------------------------------
  // 2. 获取检测前的活动异常状态
  // --------------------------------------------------

  const previousSuspiciousCodes = parameterCodes.filter(
    (parameterCode) =>
      parameterHistoryStore.get(assignmentId, parameterCode).anomaly !== null
  )

  const previousIsSuspicious = previousSuspiciousCodes.length > 0

  // --------------------------------------------------
  // 3. 第一轮：导向数据质量检测
  // --------------------------------------------------

  const anomalyResults: ParameterAnomalyResult[] = []

  for (const { parameterCode, value } of validParameters) {
    const anomaly = processParameterAnomaly({
      assignmentId,
      parameterCode,
      value,
      sampledAt,
    })

    if (anomaly) {
      anomalyResults.push(anomaly)
    }
  }

  console.log("[Pulse][Guidance] anomalyResults", anomalyResults)

  // --------------------------------------------------
  // 4. 汇总数据质量检测状态
  // --------------------------------------------------

  // 本次检测出的可疑数据
  const suspiciousResults = anomalyResults.filter(
    (result) => result.status === "suspicious"
  )

  // 检测后是否仍存在活动异常
  const isSuspicious = parameterCodes.some(
    (parameterCode) =>
      parameterHistoryStore.get(assignmentId, parameterCode).anomaly !== null
  )

  // 导向系统首次进入可疑状态
  const isNewAnomaly = !previousIsSuspicious && isSuspicious

  // 所有已配置参数均完成有效检测
  const isDetectionComplete = anomalyResults.length === parameterCodes.length

  // 导向系统整体恢复
  // 排除历史窗口失效导致的活动异常清除
  const isRecovered =
    previousIsSuspicious &&
    !isSuspicious &&
    isDetectionComplete &&
    previousSuspiciousCodes.every((parameterCode) =>
      anomalyResults.some(
        (result) => result.parameterCode === parameterCode && result.isRecovered
      )
    )

  // 是否存在基线不足
  const hasInsufficientData = anomalyResults.some(
    (result) => result.status === "insufficient_data"
  )

  // --------------------------------------------------
  // 5. 保存导向异常数据
  // --------------------------------------------------

  if (isSuspicious || suspiciousResults.length > 0) {
    const savedAnomalies: {
      id: number
      anomaly: ParameterAnomalyResult
    }[] = []

    for (const anomaly of suspiciousResults) {
      const anomalyRecord = await parameterAnomalyRepository.create({
        tbm_code: tbmCode,
        assignment_id: assignmentId,
        parameter_code: anomaly.parameterCode,

        ring_no: ringNo,
        chainage,
        sampled_at: sampledAt,

        status: "suspicious",
        current_value: anomaly.value,

        step_delta: anomaly.stepDelta!,
        baseline_snapshot: anomaly.baseline!,
        reference_value: anomaly.baseline?.median!,
        deviation: anomaly.deviation!,

        is_accepted: anomaly.isAccepted,
        started_at: anomaly.startedAt!,
      })

      if (anomalyRecord) {
        savedAnomalies.push({
          id: anomalyRecord.id,
          anomaly,
        })
      }
    }

    // 仅在导向系统首次进入异常时生成通知事件
    if (isNewAnomaly) {
      const guidanceAnomalyResult = {
        ...eventContext,

        suspiciousResults,
        anomalyIds: savedAnomalies.map((item) => item.id),

        // 生成事件时才判断是否处于观察期
        isObserving: parameterHistoryStore.isObserving(
          assignmentId,
          parameterCodes,
          sampledAt
        ),
      }

      console.log(
        "[Pulse][Guidance] New anomaly detected",
        guidanceAnomalyResult
      )

      // TODO: pulseEventBus.pushEvent(...)
      // 创建导向数据异常事件
      const primary = savedAnomalies[0]

      if (isNewAnomaly && primary) {
        const { id: anomalyId, anomaly } = primary

        pulseEventBus.publish({
          type: "guidance.suspicious",

          assignment: context.assignment,
          tbmCode,
          ringNo,
          chainage,
          occurredAt: sampledAt,

          // 四个导向参数原始值
          values: guidanceValues,

          // 代表性异常参数及对应记录
          anomalyId,
          parameterCode: anomaly.parameterCode,
          value: anomaly.value,
          referenceValue: anomaly.baseline?.median ?? null,
          deviation: anomaly.deviation,
          stepDelta: anomaly.stepDelta,

          isObserving: parameterHistoryStore.isObserving(
            assignmentId,
            parameterCodes,
            sampledAt
          ),
        })
      }
    }

    // 存在可疑数据，跳过常规阈值报警
    return
  }

  // --------------------------------------------------
  // 6. 处理异常恢复
  // --------------------------------------------------

  if (isRecovered) {
    console.log("[Pulse][Guidance] Guidance system recovered", eventContext)

    // TODO: 按需生成异常恢复事件
  }

  // --------------------------------------------------
  // 7. 检查基线及检测结果完整性
  // --------------------------------------------------

  // 基线不足或本次检测不完整，
  // 暂不执行常规导向阈值报警
  if (hasInsufficientData) {
    return
  }

  // --------------------------------------------------
  // 8. 第二轮：常规导向参数报警检测
  // --------------------------------------------------

  const alarmResults: ParameterAlarmResult[] = []
  const alarmIds: number[] = []

  for (const { parameterCode, parameter, value } of validParameters) {
    // 获取当前环适用的报警规则
    const rules = flattenThresholdRules(parameter.alarm?.rules ?? {}).filter(
      (rule) =>
        (rule.start_ring === null || ringNo >= rule.start_ring) &&
        (rule.end_ring === null || ringNo <= rule.end_ring)
    )

    if (rules.length === 0) continue

    const alarm = evaluateParameterAlarm({
      parameterCode,
      value,
      rules,
    })

    console.log("[Pulse][Guidance] Evaluated alarm", alarm)

    // 未超限，不需要加入组合报警结果
    if (!alarm.isExceeded || alarm.severity === null) {
      // TODO: 处理活动报警恢复
      continue
    }

    // 获取最高报警等级对应的规则
    const matchedRule = alarm.matchedRules.find(
      (rule) => rule.severity === alarm.severity
    )

    if (!matchedRule) continue

    alarmResults.push(alarm)

    // ------------------------------------------------
    // 保存参数报警记录
    // ------------------------------------------------

    const input: CreateParameterAlarmInput = {
      tbm_code: tbmCode,
      assignment_id: assignmentId,
      parameter_code: parameterCode,

      severity: alarm.severity,
      rule_snapshot: matchedRule,
      alarm_value: value,

      ring_no: ringNo,
      chainage,
      occurred_at: sampledAt,

      is_false_alarm: null,
    }

    const alarmRecord = await parameterAlarmRepository.create(input)

    if (alarmRecord) {
      alarmIds.push(alarmRecord.id)
    }
  }

  // --------------------------------------------------
  // 9. 汇总导向报警结果
  // --------------------------------------------------

  if (alarmResults.length === 0) return

  // 数值越大，报警等级越高
  const severity = alarmResults.reduce<Severity | null>((highest, result) => {
    if (result.severity === null) return highest

    return highest === null || result.severity > highest
      ? result.severity
      : highest
  }, null)

  if (severity === null) return

  // --------------------------------------------------
  // 10. 生成导向组合报警事件
  // --------------------------------------------------

  // TODO:
  // 后续根据活动报警状态及通知频率判断
  // 是否需要生成新的报警通知事件

  const guidanceAlarmResult = {
    ...eventContext,

    severity,
    alarmResults,
    alarmIds,

    // 仅在生成事件时查询观察期状态
    isObserving: parameterHistoryStore.isObserving(
      assignmentId,
      parameterCodes,
      sampledAt
    ),
  }

  console.log("[Pulse][Guidance] Guidance alarm result", guidanceAlarmResult)

  // TODO: pulseEventBus.pushEvent(...)
  // 创建导向组合报警事件
}
