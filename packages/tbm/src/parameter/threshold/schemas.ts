import { z } from "zod"
import {
  serialIdSchema,
  auditSchema,
  uuidSchema,
  ringSchema,
  tbmCodeSchema,
} from "@workspace/shared/schemas"

import type { ParameterCode, SeverityCode, TbmCode } from "@workspace/shared/schemas"

import { parameterThresholdBaseSchema, parameterThresholdListItemSchema } from "./default.schema"
import { Severity } from "../enum"



/**
 * tbm 专属阀值字段规则
 */
export const assignmentParameterThresholdBaseSchema = parameterThresholdBaseSchema.omit({
  parameter_code: true
}).safeExtend({

  tbm_parameter_id: serialIdSchema,
  assignment_id: uuidSchema,
  start_ring: ringSchema,
  end_ring: ringSchema,

})


export const assignmentParameterThresholdSchema = assignmentParameterThresholdBaseSchema.safeExtend({
  id: serialIdSchema,
  ...auditSchema.shape
})



export const createAssignmentParameterThresholdSchema =
  assignmentParameterThresholdBaseSchema
    .omit({
      is_disabled: true,
    })

export const updateAssignmentParameterThresholdSchema = assignmentParameterThresholdSchema
  .omit({
    id: true
  })
  .partial()

export const importAssignmentParameterThresholdSchema = parameterThresholdBaseSchema.omit({
  is_disabled: true
}).safeExtend({
  start_ring: ringSchema,
  end_ring: ringSchema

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



export const assignmentParameterThresholdListItemSchema = parameterThresholdListItemSchema.safeExtend({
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
  start_ring: ringSchema.nullable(),
  end_ring: ringSchema.nullable()
})

// export const thresholdRuleSchema = assignmentParameterThresholdBaseSchema
//   .pick({
//     start_ring: true,
//     end_ring: true,
//     threshold_type: true,
//     reference_value: true,
//     threshold_value: true,
//     severity: true
//   }).extend({
//     start_ring: ringSchema.nullable(),
//     end_ring: ringSchema.nullable(),
//     subsystem_code: codeSchema,
//     parameter_code: codeSchema,
//     parameter_name: z.string(),
//     parameter_unit: z.string(),
//     severity_name: z.string(),
//     digits: nonNegativeIntSchema.nullable()
//   })

// export type ThresholdRule = z.infer<typeof thresholdRuleSchema>







// 一台 TBM 的所有参数规则
export type ThresholdRulesByTbm = Record<TbmCode, ThresholdRulesByParameter>



export const tbmThresholdRuleListItemSchema = parameterThresholdBaseSchema.omit({
  is_disabled: true,
  remark: true
}).safeExtend({
  start_ring: ringSchema.nullable(),
  end_ring: ringSchema.nullable(),
  tbm_code: tbmCodeSchema,
  assignment_id: uuidSchema.nullable(),
  source: z.enum(["default", "assignment"])
})


export type TbmThresholdRuleListItem = z.infer<typeof tbmThresholdRuleListItemSchema>



export const thresholdRuleSchema = tbmThresholdRuleListItemSchema
  .pick({
    start_ring: true,
    end_ring: true,
    threshold_type: true,
    reference_value: true,
    threshold_value: true,
    severity: true
  }).extend({
    start_ring: ringSchema.nullable(),
    end_ring: ringSchema.nullable(),
  })

export type ThresholdRule = z.infer<typeof thresholdRuleSchema>


export const tbmThresholdRuleSchema = thresholdRuleSchema.safeExtend({
  tbm_code: tbmCodeSchema
})

export type TbmThresholdRule = z.infer<typeof tbmThresholdRuleSchema>


// 按报警等级分组
export type ThresholdRulesBySeverity = Partial<
  Record<Severity, ThresholdRule[]>
>

// 按参数编码分组
export type ThresholdRulesByParameter = Record<
  ParameterCode,
  ThresholdRulesBySeverity
>