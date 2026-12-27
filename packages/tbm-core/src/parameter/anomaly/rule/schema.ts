import { z } from "zod"
import { anomalyRuleTypeSchema, type AnomalyRuleType } from "./enum"

import {
  serialIdSchema,
  remarkSchema,
  auditSchema,
  sortOrderSchema,
} from "@workspace/shared/schemas"

/**
 * 参数阀值基础字段规则
 */
import { parameterAnomalyRuleConfigSchemas } from "./config.scheam"

/**
 * 参数异常规则基础字段
 */
const anomalyRuleBaseObjectSchema = z.object({
  name: z.string().min(1),
  rule_type: anomalyRuleTypeSchema,
  config: z.unknown(),
  remark: remarkSchema.optional(),
})

// 统一添加配置校验
function validateAnomalyRuleConfig(
  data: {
    rule_type: AnomalyRuleType
    config: unknown
  },
  ctx: z.RefinementCtx
) {
  const schema = parameterAnomalyRuleConfigSchemas[data.rule_type]

  const result = schema.safeParse(data.config)

  if (!result.success) {
    for (const issue of result.error.issues) {
      ctx.addIssue({
        code: "custom",
        path: ["config", ...issue.path],
        message: issue.message,
      })
    }
  }
}

// 基础规则
export const anomalyRuleBaseSchema = anomalyRuleBaseObjectSchema.superRefine(
  validateAnomalyRuleConfig
)

// 完整规则
export const anomalyRuleSchema = anomalyRuleBaseSchema.safeExtend({
  id: serialIdSchema,
  is_enabled: z.boolean(),
})

export const anomalyRuleWithAuditSchema = anomalyRuleSchema.safeExtend({
  ...auditSchema.shape,
})

export const createAnomalyRuleSchema = anomalyRuleBaseSchema

export const updateAnomalyRuleSchema = anomalyRuleSchema
  .omit({
    id: true,
  })
  .partial()

export type AnomalyRule = z.infer<typeof anomalyRuleSchema>

export type AnomalyRuleBase = z.infer<typeof anomalyRuleBaseSchema>

export type CreateAnomalyRuleInput = z.input<typeof createAnomalyRuleSchema>

export type CreateAnomalyRuleOutput = z.output<typeof createAnomalyRuleSchema>

export type UpdateAnomalyRuleInput = z.input<typeof updateAnomalyRuleSchema>
export type UpdateAnomalyRuleOutput = z.output<typeof updateAnomalyRuleSchema>

export type anomalyRuleFields = keyof z.infer<typeof anomalyRuleSchema>

export const createAnomalyRuleDefaults = {
  name: "参数校验规则",
  rule_type: "baseline_deviation",
  config: {
    level: {
      normal_limit: 20,
      level_step: 20,
    },
    window_ms: 300000,
    min_samples: 24,
  },
  remark: null,
} satisfies CreateAnomalyRuleInput

export const meanDeviationConfigSchema = z.object({
  threshold: z.number().positive(),
  use_absolute: z.boolean().default(true),
})

export type MeanDeviationConfig = z.infer<typeof meanDeviationConfigSchema>

export const anomalyRuleBindingBaseSchema = z.object({
  anomaly_rule_id: serialIdSchema,
  parameter_code: z.string().min(1),

  sort_order: sortOrderSchema,
})

export type AnomalyRuleBindingBase = z.infer<
  typeof anomalyRuleBindingBaseSchema
>

export const anomalyRuleBindingSchema = anomalyRuleBindingBaseSchema.safeExtend(
  {
    id: serialIdSchema,
    is_enabled: z.boolean(),
  }
)

export const createAnomalyRuleBindingSchema = anomalyRuleBindingBaseSchema

export const updateAnomalyRuleBindingSchema = anomalyRuleBindingSchema
  .omit({
    id: true,
  })
  .partial()

export type AnomalyRuleBinding = z.infer<typeof anomalyRuleBindingSchema>

export type CreateAnomalyRuleBindingInput = z.input<
  typeof createAnomalyRuleBindingSchema
>

export type UpdateAnomalyRuleBindingInput = z.input<
  typeof updateAnomalyRuleBindingSchema
>
export type UpdateAnomalyRuleBindingOutput = z.output<
  typeof updateAnomalyRuleBindingSchema
>
export type CreateAnomalyRuleBindingOutput = z.output<
  typeof createAnomalyRuleBindingSchema
>

export const anomalyRuleBindingWithRuleSchema = anomalyRuleBindingSchema.extend(
  {
    rule: anomalyRuleSchema,
  }
)

export type AnomalyRuleBindingWithRule = z.infer<
  typeof anomalyRuleBindingWithRuleSchema
>
