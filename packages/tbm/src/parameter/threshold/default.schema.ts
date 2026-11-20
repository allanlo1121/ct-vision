import { z } from "zod"


import {
  serialIdSchema,
  isDisabledSchema,
  auditSchema,
  codeSchema,
} from "@workspace/shared/schemas"
import { thresholdTypeSchema, } from "./enum"
import { severitySchema } from "../enum"
import { parameterBaseSchema } from "../schema"

/**
 * 参数阀值基础字段规则
 */
export const parameterThresholdBaseSchema = z.object({

  parameter_code: codeSchema,

  threshold_type: thresholdTypeSchema,

  severity: severitySchema,

  reference_value: z.number().nullable(),

  threshold_value: z.number(),

  remark: z.string().max(50, { message: "描述最多50个字符" }).nullable().meta({
    title: "描述",
    description: "参数阀值的描述",
  }),

})


export const parameterThresholdSchema = parameterThresholdBaseSchema.safeExtend({
  id: serialIdSchema,
  is_disabled: isDisabledSchema
})

export const parameterThresholdWithAuditSchema = parameterThresholdSchema.safeExtend({
  ...auditSchema.shape
})

export const parameterThresholdWithBaseSchema = parameterThresholdSchema.safeExtend({
  parameter: parameterBaseSchema
})

export const createParameterThresholdSchema =
  parameterThresholdBaseSchema

export const updateParameterThresholdSchema = parameterThresholdSchema.omit({
  id: true
})
  .partial()

export const importParameterThresholdSchema = createParameterThresholdSchema

export type ParameterThreshold = z.infer<typeof parameterThresholdSchema>

export type ParameterWithAThreshold = z.infer<typeof thresholdWithParameterSchema>

export type ParameterThresholdWithBase = z.infer<typeof parameterThresholdWithBaseSchema>

export type ParameterThresholdBase = z.infer<
  typeof parameterThresholdBaseSchema
>

export type CreateParameterThresholdInput = z.input<
  typeof createParameterThresholdSchema
>

export type CreateParameterThresholdOutput = z.output<
  typeof createParameterThresholdSchema
>

export type ImportParameterThresholdInput = z.input<
  typeof importParameterThresholdSchema
>
export type ImportParameterThresholdOutput = z.output<
  typeof importParameterThresholdSchema
>

export type UpdateParameterThresholdInput = z.input<
  typeof updateParameterThresholdSchema
>
export type UpdateParameterThresholdOutput = z.output<
  typeof updateParameterThresholdSchema
>

export type ParameterThresholdFields = keyof z.infer<
  typeof parameterThresholdSchema
>

export const createParameterThresholdDefaults = {
  parameter_code: "",
  severity: 1,
  threshold_type: "deviation",
  reference_value: null,
  threshold_value: 0,
  remark: null
} satisfies CreateParameterThresholdInput


export const thresholdWithParameterSchema =
  parameterThresholdWithAuditSchema.extend({
    parameter: parameterBaseSchema,
  })

export type ThresholdWithParameter = z.infer<typeof thresholdWithParameterSchema>



export const alarmParameterListItemSchema =
  parameterBaseSchema.pick({
    code: true,
    subsystem_code: true,
    name: true,
    data_type: true,
    digits: true,
    unit: true,
    min_change_value: true,
    max_report_interval_ms: true,
  }).safeExtend({
    thresholds: z.array(parameterThresholdSchema),
  })

export type AlarmParameterListItem =
  z.infer<typeof alarmParameterListItemSchema>

















