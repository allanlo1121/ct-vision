import { z } from "zod"
import { parameterAnomalyLevelConfigSchema } from "./anomaly-level.schema"
import { intervalMsSchema, positiveIntSchema } from "@workspace/shared/schemas"
import type { AnomalyRuleType } from "./enum"

export const baselineDeviationConfigSchema = z.object({
  window_ms: intervalMsSchema.default(300000),
  min_samples: positiveIntSchema.default(24),

  level: parameterAnomalyLevelConfigSchema,
})

export type BaselineDeviationConfig = z.infer<
  typeof baselineDeviationConfigSchema
>

export const stepChangeConfigSchema = z.object({
  // 参考样本数量
  reference_samples: positiveIntSchema.default(3),

  // 质量等级
  level: parameterAnomalyLevelConfigSchema,
})

export type StepChangeConfig = z.infer<typeof stepChangeConfigSchema>

export const rangeCheckConfigSchema = z
  .object({
    // 允许范围
    min_value: z.number().optional(),
    max_value: z.number().optional(),

    // 质量等级
    level: parameterAnomalyLevelConfigSchema,
  })
  .refine(
    (data) => data.min_value !== undefined || data.max_value !== undefined,
    {
      message: "At least one of min_value or max_value is required",
    }
  )
  .refine(
    (data) =>
      data.min_value === undefined ||
      data.max_value === undefined ||
      data.min_value <= data.max_value,
    {
      message: "min_value cannot be greater than max_value",
    }
  )

export type RangeCheckConfig = z.infer<typeof rangeCheckConfigSchema>

export const stuckValueConfigSchema = z.object({
  // 检测窗口
  window_ms: intervalMsSchema.default(1800000),

  // 最少样本数量
  min_samples: positiveIntSchema.default(6),

  // 数值变化容差
  tolerance: z.number().nonnegative().default(0),

  // 质量等级
  level: parameterAnomalyLevelConfigSchema,
})

export type StuckValueConfig = z.infer<typeof stuckValueConfigSchema>

export const parameterAnomalyRuleConfigSchemas = {
  baseline_deviation: baselineDeviationConfigSchema,
  step_change: stepChangeConfigSchema,
  range_check: rangeCheckConfigSchema,
  stuck_value: stuckValueConfigSchema,
} as const satisfies Record<AnomalyRuleType, z.ZodType>

export type ParameterAnomalyRuleConfig = z.infer<
  (typeof parameterAnomalyRuleConfigSchemas)[keyof typeof parameterAnomalyRuleConfigSchemas]
>

export function parseParameterAnomalyConfig(
  ruleType: keyof typeof parameterAnomalyRuleConfigSchemas,
  config: unknown
) {
  return parameterAnomalyRuleConfigSchemas[ruleType].parse(config)
}
