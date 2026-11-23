
import { ThresholdRule, ThresholdRulesBySeverity, } from "@workspace/tbm-core/parameter"
import { Severity } from "@workspace/tbm-core/parameter"



export type ThresholdResult = {
  severity: Severity
  rule: ThresholdRule
} | null

export function evaluateThresholds(
  value: number,
  ringNo: number | null,
  rules: ThresholdRulesBySeverity
): ThresholdResult {

  // console.log("[Pulse][Alarm] Evaluating thresholds for value:", value, "ringNo:", ringNo)
  // 告警等级从高到低
  const severityEntries = Object.entries(rules).sort(
    ([a], [b]) => Number(b) - Number(a)
  )

  for (const [severity, severityRules] of severityEntries) {
    if (!severityRules?.length) continue

    // 1. 查找当前环号适用的专用规则
    const specificRules = severityRules.filter((rule) => {
      if (
        rule.start_ring === null &&
        rule.end_ring === null
      ) {
        return false
      }

      if (ringNo === null) return false

      return (
        (rule.start_ring === null ||
          ringNo >= rule.start_ring) &&
        (rule.end_ring === null ||
          ringNo <= rule.end_ring)
      )
    })

    // 2. 查找默认规则
    const defaultRules = severityRules.filter(
      (rule) =>
        rule.start_ring === null &&
        rule.end_ring === null
    )

    // 3. 专用规则只覆盖相同类型的默认规则
    const overriddenTypes = new Set(
      specificRules.map((rule) => rule.threshold_type)
    )

    const applicableRules = [
      ...specificRules,
      ...defaultRules.filter(
        (rule) =>
          !overriddenTypes.has(rule.threshold_type)
      ),
    ]

    // 4. 当前等级是否命中
    for (const rule of applicableRules) {
      if (evaluateThreshold(value, rule)) {
        return {
          severity: Number(severity) as Severity,
          rule,
        }
      }
    }
  }

  return null
}

export function evaluateThreshold(
  value: number,
  rule: ThresholdRule
): boolean {
  if (!Number.isFinite(value)) return false

  const {
    threshold_type,
    threshold_value,
    reference_value,
  } = rule

  switch (threshold_type) {
    case "upper":
      return value > threshold_value

    case "lower":
      return value < threshold_value

    case "deviation":
      return (
        reference_value !== null &&
        Math.abs(value - reference_value) >
        threshold_value
      )

    default:
      return false
  }
}
