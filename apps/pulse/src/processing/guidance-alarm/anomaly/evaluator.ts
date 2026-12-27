import type { ParameterBaseline } from "./types"
import { ANOMALY_CONFIG } from "./constants"

export function evaluateParameterAnomaly({
  value,
  baseline,
}: {
  value: number
  baseline: ParameterBaseline | null
}) {
  const config = ANOMALY_CONFIG

  if (
    !baseline ||
    baseline.sampleCount < config.minSamples
  ) {
    return {
      status: "insufficient_data" as const,
      deviation: null,
      stepDelta: null,
      threshold: null,
    }
  }

  // 与历史中位数的偏差
  const deviation = Math.abs(
    value - baseline.median
  )

  // 与最后一个可信采样点的变化量
  const stepDelta = Math.abs(
    value - baseline.lastValue
  )

  // MAD 自适应阈值
  const robustSigma = 1.4826 * baseline.mad

  const threshold = Math.max(
    config.minDeviation,
    config.madMultiplier * robustSigma
  )

  const isSuspicious =
    deviation > threshold &&
    stepDelta > config.jumpThreshold

  return {
    status: isSuspicious
      ? "suspicious" as const
      : "normal" as const,

    deviation,
    stepDelta,
    threshold,
  }
}