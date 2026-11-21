import { z } from "zod"


import {
  serialIdSchema,
  auditSchema,
  intervalMsSchema,
  remarkSchema,
  sortOrderSchema,
  positiveIntSchema
} from "@workspace/shared/schemas"
import { anomalyRuleTypeSchema } from "./enum"

import { parameterCodeSchema } from "../enum"

/**
 * 参数阀值基础字段规则
 */
export const anomalyRuleBaseSchema = z.object({

  name: z.string(),

  rule_type: anomalyRuleTypeSchema,

  window_ms: intervalMsSchema,

  min_samples: positiveIntSchema,

  config: z.record(z.string(), z.json()).default({}),

  remark: remarkSchema
})


export const anomalyRuleSchema = anomalyRuleBaseSchema.safeExtend({
  id: serialIdSchema,
  is_enabled: z.boolean()
})

export const anomalyRuleWithAuditSchema = anomalyRuleSchema.safeExtend({
  ...auditSchema.shape
})


export const createAnomalyRuleSchema =
  anomalyRuleBaseSchema

export const updateAnomalyRuleSchema = anomalyRuleSchema.omit({
  id: true
})
  .partial()


export type AnomalyRule = z.infer<typeof anomalyRuleSchema>


export type AnomalyRuleBase = z.infer<
  typeof anomalyRuleBaseSchema
>

export type CreateAnomalyRuleInput = z.input<
  typeof createAnomalyRuleSchema
>

export type CreateAnomalyRuleOutput = z.output<
  typeof createAnomalyRuleSchema
>


export type UpdateAnomalyRuleInput = z.input<
  typeof updateAnomalyRuleSchema
>
export type UpdateAnomalyRuleOutput = z.output<
  typeof updateAnomalyRuleSchema
>

export type anomalyRuleFields = keyof z.infer<
  typeof anomalyRuleSchema
>

export const createAnomalyRuleDefaults = {
  name: "参数校验规则",
  rule_type: "mean_deviation",
  window_ms: 10000,
  min_samples: 24,
  config: {},
  remark: null
} satisfies CreateAnomalyRuleInput

export const meanDeviationConfigSchema = z.object({
  threshold: z.number().positive(),
  use_absolute: z.boolean().default(true),
})

export type MeanDeviationConfig = z.infer<typeof meanDeviationConfigSchema>



export const anomalyRuleBindBaseSchema = z.object({
  anomaly_rule_id: serialIdSchema,
  parameter_code: parameterCodeSchema,
  is_enabled: z.boolean(),
  sort_order: sortOrderSchema
})

export type AnomalyRuleBind = z.infer<typeof anomalyRuleBindBaseSchema>

export const anomalyRuleBindSchema = anomalyRuleBindBaseSchema.safeExtend({
  id: serialIdSchema
})

export const anomalyRuleItemSchema = anomalyRuleSchema.omit({
  is_enabled: true
})

export type AnomalyRuleItem = z.infer<typeof anomalyRuleItemSchema>

export const anomalyRuleBindingItemSchema = z.object({
  parameter_code: parameterCodeSchema,
  sort_order: sortOrderSchema,
  rule: anomalyRuleItemSchema,
})

export type AnomalyRuleBindingItem =
  z.infer<typeof anomalyRuleBindingItemSchema>

// 绑定记录列表
export const anomalyRuleBindingListSchema =
  z.array(anomalyRuleBindingItemSchema)

export type AnomalyRuleBindingList =
  z.infer<typeof anomalyRuleBindingListSchema>



















