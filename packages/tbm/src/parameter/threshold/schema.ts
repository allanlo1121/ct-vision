import { z } from "zod"
import {
  serialIdSchema,
  auditSchema,
  uuidSchema,
  ringNoSchema,
  tbmCodeSchema,
} from "@workspace/shared/schemas"

import type { TbmCode } from "../../enum"
import type { ParameterCode, Severity } from "../enum"

import { parameterThresholdBaseSchema, thresholdWithParameterSchema } from "./default.schema"



/**
 * tbm 专属阀值字段规则
 */
export const assignmentParameterThresholdBaseSchema = parameterThresholdBaseSchema.omit({
  parameter_code: true
}).safeExtend({
  tbm_parameter_id: serialIdSchema,
  assignment_id: uuidSchema,
  start_ring: ringNoSchema,
  end_ring: ringNoSchema,
})


export const assignmentParameterThresholdSchema = assignmentParameterThresholdBaseSchema.safeExtend({
  id: serialIdSchema,
  ...auditSchema.shape
})



export const createAssignmentParameterThresholdSchema =
  assignmentParameterThresholdBaseSchema


export const updateAssignmentParameterThresholdSchema = assignmentParameterThresholdSchema
  .omit({
    id: true
  })
  .partial()

export const importAssignmentParameterThresholdSchema = parameterThresholdBaseSchema.safeExtend({
  start_ring: ringNoSchema,
  end_ring: ringNoSchema

})

export type AssignmentParameterThreshold = z.infer<typeof assignmentParameterThresholdSchema>


export type AssignmentParameterThresholdBase = z.infer<
  typeof assignmentParameterThresholdBaseSchema
>

export type CreateAssignmentParameterThresholdInput = z.input<
  typeof createAssignmentParameterThresholdSchema
>

export type CreateAssignmentParameterThresholdOutput = z.output<
  typeof createAssignmentParameterThresholdSchema
>

export type ImportAssignmentParameterThresholdInput = z.input<
  typeof importAssignmentParameterThresholdSchema
>
export type ImportAssignmentParameterThresholdOutput = z.output<
  typeof importAssignmentParameterThresholdSchema
>

export type UpdateAssignmentParameterThresholdInput = z.input<
  typeof updateAssignmentParameterThresholdSchema
>
export type UpdateAssignmentParameterThresholdOutput = z.output<
  typeof updateAssignmentParameterThresholdSchema
>

export type AssignmentParameterThresholdFields = keyof z.infer<
  typeof assignmentParameterThresholdSchema
>



export const assignmentParameterThresholdListItemSchema = thresholdWithParameterSchema.safeExtend({
  ...assignmentParameterThresholdBaseSchema.pick({
    start_ring: true,
    end_ring: true,
    tbm_parameter_id: true,
    assignment_id: true
  }).shape

})

export type AssignmentParameterThresholdListItem = z.infer<typeof assignmentParameterThresholdListItemSchema>



export const parameterRuleSnapshotSchema = assignmentParameterThresholdBaseSchema.pick({
  start_ring: true,
  end_ring: true,
  threshold_type: true,
  reference_value: true,
  threshold_value: true,
}).extend({
  start_ring: ringNoSchema.nullable(),
  end_ring: ringNoSchema.nullable()
})





// // 一台 TBM 的所有参数规则
// export type ThresholdRulesByTbm = Record<TbmCode, ThresholdRulesByParameter>



export const tbmThresholdRuleItemSchema = parameterThresholdBaseSchema.omit({ remark: true }).safeExtend({
  tbm_code: tbmCodeSchema,
  start_ring: ringNoSchema.nullable(),
  end_ring: ringNoSchema.nullable(),
})


export type TbmThresholdRuleItem = z.infer<typeof tbmThresholdRuleItemSchema>



export const thresholdRuleSchema = parameterThresholdBaseSchema.omit({
  parameter_code: true,
  severity: true,
  remark: true
}).safeExtend({
  start_ring: ringNoSchema.nullable(),
  end_ring: ringNoSchema.nullable(),
})

export type ThresholdRule = z.infer<typeof thresholdRuleSchema>


export const tbmThresholdRuleSchema = thresholdRuleSchema.safeExtend({
  tbm_code: tbmCodeSchema
})

export type TbmThresholdRule = z.infer<typeof tbmThresholdRuleSchema>


export type ThresholdRulesBySeverity = Partial<
  Record<Severity, ThresholdRule[]>
>

export type ThresholdRulesByParameter = Partial<
  Record<ParameterCode, ThresholdRulesBySeverity>
>

export type ThresholdRulesByTbm = Partial<
  Record<TbmCode, ThresholdRulesByParameter>
>
