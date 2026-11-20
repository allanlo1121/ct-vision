import { z } from "zod"

import {
  serialIdSchema,
  remarkSchema,
  positiveIntSchema,
  timestampSchema,
  reviewStatusSchema,
  uuidSchema,
  ringNoSchema,
} from "@workspace/shared/schemas"


import { parameterCodeSchema } from "../enum"
import { tbmCodeSchema } from "../../enum"

/**
 * 参数阀值基础字段规则
 */
export const anomalyDetectionBaseSchema = z.object({

  tbm_code: tbmCodeSchema,

  parameter_code: parameterCodeSchema,

  anomaly_rule_id: serialIdSchema,

  ring_no: ringNoSchema,

  sampled_at: timestampSchema,

  current_value: z.number(),

  reference_value: z.number().optional(),

  deviation: z.number().optional(),

  sample_count: positiveIntSchema,

  is_suspicious: z.boolean(),

  review_status: reviewStatusSchema,

  reviewed_at: timestampSchema.optional(),
  reviewed_by: uuidSchema.optional(),
  review_remark: remarkSchema.optional(),

})


export const anomalyDetectionSchema = anomalyDetectionBaseSchema.safeExtend({
  id: serialIdSchema
})

export const anomalyDetectionWithAuditSchema = anomalyDetectionSchema.safeExtend({
  created_at: timestampSchema,
})


export const createAnomalyDetectionSchema =
  anomalyDetectionBaseSchema

export const updateAnomalyDetectionSchema = anomalyDetectionSchema.omit({
  id: true
})
  .partial()


export type AnomalyDetection = z.infer<typeof anomalyDetectionSchema>


export type AnomalyDetectionBase = z.infer<
  typeof anomalyDetectionBaseSchema
>

export type CreateAnomalyDetectionInput = z.input<
  typeof createAnomalyDetectionSchema
>

export type CreateAnomalyDetectionOutput = z.output<
  typeof createAnomalyDetectionSchema
>


export type UpdateAnomalyDetectionInput = z.input<
  typeof updateAnomalyDetectionSchema
>
export type UpdateAnomalyDetectionOutput = z.output<
  typeof updateAnomalyDetectionSchema
>

export type anomalyDetectionFields = keyof z.infer<
  typeof anomalyDetectionSchema
>























