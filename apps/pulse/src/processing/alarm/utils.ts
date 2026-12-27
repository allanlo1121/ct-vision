import type { ParameterAlarmRule } from "./types"

import type {
  ThresholdRulesBySeverity,
  Severity,
} from "@workspace/tbm-core/parameter"

export function flattenThresholdRules(
  rules: ThresholdRulesBySeverity
): ParameterAlarmRule[] {
  return Object.entries(rules).flatMap(([severity, items]) =>
    items.map((rule) => ({
      ...rule,
      severity: Number(severity) as Severity,
    }))
  )
}
