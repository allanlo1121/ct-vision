import { z } from "zod"

export const anomalyStatusSchema = z.enum([
  "insufficient_data",
  "normal",
  "suspicious",
])

export type AnomalyStatus = z.infer<typeof anomalyStatusSchema>

export const anomalyStatusLabels = {
  insufficient_data: "数据不足",
  normal: "正常",
  suspicious: "可疑",
} as const satisfies Record<AnomalyStatus, string>

export const anomalyStatusOptions = anomalyStatusSchema.options.map(
  (value) => ({
    value,
    label: anomalyStatusLabels[value],
  })
)



export const anomalyRuleTypeSchema = z.enum([
  "baseline_deviation",
  "step_change",
  "range_check",
  "stuck_value",
])

export type AnomalyRuleType = z.infer<typeof anomalyRuleTypeSchema>

export const anomalyRuleTypeLabels = {
  baseline_deviation: "基线偏差",
  step_change: "突变",
  range_check: "范围",
  stuck_value: "固定值",
} as const satisfies Record<AnomalyRuleType, string>

export const anomalyRuleTypeOptions = anomalyRuleTypeSchema.options.map(
  (value) => ({
    value,
    label: anomalyRuleTypeLabels[value],
  })
)
