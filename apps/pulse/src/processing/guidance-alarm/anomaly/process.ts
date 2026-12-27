import type { ParameterAnomalyResult } from "./types"
import { ANOMALY_CONFIG } from "./constants"
import { parameterHistoryStore } from "./history-store"
import { calculateParameterBaseline } from "./statistics"
import { evaluateParameterAnomaly } from "./evaluator"

export function processParameterAnomaly({
  assignmentId,
  parameterCode,
  value,
  sampledAt,
  acceptAnomaly = false,
}: {
  assignmentId: string
  parameterCode: string
  value: number
  sampledAt: string
  acceptAnomaly?: boolean
}): ParameterAnomalyResult | null {
  const timestamp = Date.parse(sampledAt)

  if (!Number.isFinite(timestamp) || !Number.isFinite(value)) {
    return null
  }

  const config = ANOMALY_CONFIG

  const history = parameterHistoryStore.get(assignmentId, parameterCode)

  // --------------------------------------------------
  // 1. 采样校验及历史窗口维护
  // --------------------------------------------------

  // 忽略重复和乱序采样
  if (
    history.lastSampledAt !== null &&
    timestamp <= Date.parse(history.lastSampledAt)
  ) {
    return null
  }

  // 更新最近采样时间
  history.lastSampledAt = sampledAt

  // 移除过期的历史有效样本
  history.samples = history.samples.filter(
    (sample) =>
      Date.parse(sample.sampledAt) >= timestamp - config.windowSeconds * 1000
  )

  // 历史窗口完全失效，重新初始化
  if (history.samples.length === 0 && history.initializedAt !== null) {
    history.anomaly = null
    history.initializedAt = null
  }

  // 获取当前活动异常状态
  const activeAnomaly = history.anomaly

  console.log("[Pulse][Guidance] Parameter history", history)

  // --------------------------------------------------
  // 2. 计算基线及异常检测结果
  // --------------------------------------------------

  // 已存在活动异常时，使用冻结基线
  const baseline =
    activeAnomaly?.baseline ?? calculateParameterBaseline(history.samples)

  const evaluation = evaluateParameterAnomaly({
    value,
    baseline,
  })

  // 异常开始时间
  const startedAt =
    activeAnomaly?.startedAt ??
    (evaluation.status === "suspicious" ? sampledAt : null)

  // 异常持续时间
  const durationSeconds = startedAt
    ? Math.max(0, (timestamp - Date.parse(startedAt)) / 1000)
    : 0

  const baseResult = {
    parameterCode,
    value,
    baseline,

    deviation: evaluation.deviation,
    stepDelta: evaluation.stepDelta,
    threshold: evaluation.threshold,

    startedAt,
    durationSeconds,

    isNew: false,
    isEscalated: false,
    isRecovered: false,
    isAccepted: false,
  }

  // --------------------------------------------------
  // 3. 人工确认数据有效
  // --------------------------------------------------

  if (acceptAnomaly) {
    // 解除活动异常状态，但保留历史有效样本
    history.anomaly = null

    // 当前采样值加入历史窗口
    parameterHistoryStore.addSample(history, {
      value,
      sampledAt: sampledAt,
    })

    return {
      ...baseResult,

      // 保留原始异常状态
      status: activeAnomaly?.status ?? evaluation.status,

      isNew: !activeAnomaly && evaluation.status === "suspicious",

      isAccepted: true,
    }
  }

  // --------------------------------------------------
  // 4. 基线不足，初始化历史窗口
  // --------------------------------------------------

  if (!activeAnomaly && evaluation.status === "insufficient_data") {
    parameterHistoryStore.addSample(history, {
      value,
      sampledAt: sampledAt,
    })

    return {
      ...baseResult,
      status: "insufficient_data",
      startedAt: sampledAt,
    }
  }

  // --------------------------------------------------
  // 5. 当前没有活动异常
  // --------------------------------------------------

  if (!activeAnomaly) {
    // 5.1 首次发现可疑数据
    if (evaluation.status === "suspicious" && baseline) {
      history.anomaly = {
        startedAt: sampledAt,
        lastSampledAt: sampledAt,

        // 冻结异常发生前的可信基线
        baseline,

        initialValue: value,
        currentValue: value,

        minValue: value,
        maxValue: value,

        sampleCount: 1,
        recoveryCount: 0,

        status: "suspicious",
      }

      // 可疑数据不加入历史有效窗口
      return {
        ...baseResult,
        status: "suspicious",
        isNew: true,
      }
    }

    // 5.2 正常数据加入滑动窗口
    parameterHistoryStore.addSample(history, {
      value,
      sampledAt: sampledAt,
    })

    return {
      ...baseResult,
      status: "normal",
    }
  }

  // --------------------------------------------------
  // 6. 已有活动异常，更新异常状态
  // --------------------------------------------------

  activeAnomaly.currentValue = value

  activeAnomaly.minValue = Math.min(activeAnomaly.minValue, value)

  activeAnomaly.maxValue = Math.max(activeAnomaly.maxValue, value)

  activeAnomaly.sampleCount += 1
  activeAnomaly.lastSampledAt = sampledAt

  const deviation = Math.abs(value - activeAnomaly.baseline.median)

  // --------------------------------------------------
  // 7. 判断是否恢复到原可信基线
  // --------------------------------------------------

  if (deviation <= config.recoveryThreshold) {
    activeAnomaly.recoveryCount += 1
  } else {
    activeAnomaly.recoveryCount = 0
  }

  // 连续多个采样点恢复正常，结束活动异常
  if (activeAnomaly.recoveryCount >= config.recoverySamples) {
    history.anomaly = null

    parameterHistoryStore.addSample(history, {
      value,
      sampledAt: sampledAt,
    })

    return {
      ...baseResult,
      status: "normal",
      isRecovered: true,
    }
  }

  // --------------------------------------------------
  // 9. 异常期间不更新历史有效窗口
  // --------------------------------------------------

  return {
    ...baseResult,
    status: activeAnomaly.status,
    isRecovered: false,
  }
}
