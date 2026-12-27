import type { EvaluateParameterAlarmInput, ParameterAlarmResult } from "./types"
import type { ThresholdRule, Severity } from "@workspace/tbm-core/parameter"
import type { ParameterAlarmRule } from "./types"

export function evaluateParameterAlarm({
  parameterCode,
  value,
  rules,
}: EvaluateParameterAlarmInput): ParameterAlarmResult {
  if (!Number.isFinite(value)) {
    throw new Error(`Invalid parameter value: ${parameterCode}`)
  }

  const matchedRules: ParameterAlarmRule[] = []

  let severity: Severity | null = null

  for (const rule of rules) {
    // 1. 判断是否超限
    if (!isThresholdExceeded(value, rule)) continue

    // 2. 收集命中的规则
    matchedRules.push(rule)

    // 3. 获取最高报警等级（数值越大，等级越高）
    if (severity === null || rule.severity > severity) {
      severity = rule.severity
    }
  }

  return {
    parameterCode,
    value,
    isExceeded: matchedRules.length > 0,
    severity,
    matchedRules,
  }
}

export function isThresholdExceeded(
  value: number,
  rule: ThresholdRule
): boolean {
  switch (rule.threshold_type) {
    case "upper":
      return value > rule.threshold_value

    case "lower":
      return value < rule.threshold_value

    case "deviation":
      return (
        Math.abs(value - (rule.reference_value ?? 0)) > rule.threshold_value
      )
  }
}
