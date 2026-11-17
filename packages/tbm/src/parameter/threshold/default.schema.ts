import { z } from "zod"


import {
  serialIdSchema,
  nameSchema,
  isDisabledSchema,
  auditSchema,
  codeSchema
} from "@workspace/shared/schemas"
import { thresholdTypeSchema, } from "./enum"
import { severitySchema } from "../enum"
import { parameterBaseSchema } from "../schemas"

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

  is_disabled: isDisabledSchema,
})


export const parameterThresholdSchema = parameterThresholdBaseSchema.safeExtend({
  id: serialIdSchema,
  ...auditSchema.shape
})

export const parameterThresholdWithBaseSchema = parameterThresholdSchema.safeExtend({
  parameter: parameterBaseSchema
})

export const createParameterThresholdSchema =
  parameterThresholdBaseSchema
    .omit({
      is_disabled: true,
    })
export const updateParameterThresholdSchema = createParameterThresholdSchema
  .partial()

export const importParameterThresholdSchema = createParameterThresholdSchema

export type ParameterThreshold = z.infer<typeof parameterThresholdSchema>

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


export const parameterThresholdListItemSchema = parameterThresholdBaseSchema.omit({
  is_disabled: true,
  remark: true
}).extend({
  id: serialIdSchema.nullable(),
  severity: severitySchema.nullable(),
  threshold_type: thresholdTypeSchema.nullable(),
  threshold_value: z.number().nullable(),
  parameter_name: nameSchema,
  ...parameterBaseSchema.omit({
    code: true,
    name: true,
    description: true,
    is_realdata_enabled: true,
    is_disabled: true
  }).shape
})


export type ParameterThresholdListItem = z.infer<typeof parameterThresholdListItemSchema>





















