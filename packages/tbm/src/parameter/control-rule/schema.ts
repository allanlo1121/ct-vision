import { z } from "zod"
import { serialIdSchema, timestampSchema, uuidSchema, ringNoSchema, nameSchema } from "@workspace/shared"
import { aggregationSchema } from "./enum"



import { parameterControlDefaultRuleBaseSchema, parameterControlDefaultRuleListItemSchema } from "./default.schema"

import { parameterCodeSchema } from "../enum"


export const assignmentParameterControlRuleBaseSchema = parameterControlDefaultRuleBaseSchema.omit({
    parameter_code: true,
}).safeExtend({

    assignment_id: uuidSchema,
    start_ring: ringNoSchema,
    end_ring: ringNoSchema,
    tbm_parameter_id: serialIdSchema,
})

export const assignmentParameterControlRuleSchema = assignmentParameterControlRuleBaseSchema.safeExtend({
    id: serialIdSchema,
    created_at: timestampSchema,
    updated_at: timestampSchema,
})

// 新增 Schema
export const createAssignmentParameterControlRuleSchema =
    assignmentParameterControlRuleBaseSchema
        .extend({
            aggregation: aggregationSchema.default("avg"),
         
            is_enabled: z.boolean().default(true),

            target_value: z.number().nullable().default(null),
            min_value: z.number().nullable().default(null),
            max_value: z.number().nullable().default(null),

            control_description: z.string().nullable().default(null),
            remark: z.string().nullable().default(null),
        })
        .refine((data) => data.start_ring <= data.end_ring, {
            message: "起始环号不能大于结束环号",
            path: ["end_ring"],
        })
        .refine(
            (data) =>
                data.min_value !== null ||
                data.max_value !== null ||
                data.target_value !== null,
            {
                message: "目标值、允许下限、允许上限至少填写一项",
                path: ["target_value"],
            }
        )
        .refine(
            (data) =>
                data.min_value === null ||
                data.max_value === null ||
                data.min_value <= data.max_value,
            {
                message: "允许下限不能大于允许上限",
                path: ["max_value"],
            }
        )



// 修改 Schema
export const updateAssignmentParameterControlRuleSchema =
    createAssignmentParameterControlRuleSchema

// 类型
export type AssignmentParameterControlRuleBase = z.infer<
    typeof assignmentParameterControlRuleBaseSchema
>
export type AssignmentParameterControlRule = z.infer<
    typeof assignmentParameterControlRuleSchema
>

export type CreateAssignmentParameterControlRuleInput = z.input<
    typeof createAssignmentParameterControlRuleSchema
>

export type CreateAssignmentParameterControlRuleOutput = z.output<
    typeof createAssignmentParameterControlRuleSchema
>

export type UpdateAssignmentParameterControlRuleInput = z.input<
    typeof updateAssignmentParameterControlRuleSchema
>

export type UpdateAssignmentParameterControlRuleOutput = z.output<
    typeof updateAssignmentParameterControlRuleSchema
>

// 单条导入记录
export const importAssignmentParameterControlRuleSchema =
    parameterControlDefaultRuleBaseSchema.omit({
        parameter_code: true
    }).safeExtend({
        start_ring: ringNoSchema,
        end_ring: ringNoSchema
    })



export type ImportAssignmentParameterControlRuleInput = z.input<
    typeof importAssignmentParameterControlRuleSchema
>

export type ImportAssignmentParameterControlRuleOutput = z.output<
    typeof importAssignmentParameterControlRuleSchema
>

export const assignmentParameterControlRuleListItemSchema = parameterControlDefaultRuleListItemSchema.safeExtend({
    ...assignmentParameterControlRuleBaseSchema.pick({
        start_ring: true,
        end_ring: true,
        tbm_parameter_id: true,
        assignment_id: true
    }).shape

})

export type AssignmentParameterControlRuleListItem = z.infer<
    typeof assignmentParameterControlRuleListItemSchema
>



export const assignmentParameterControlRuleItemSchema = assignmentParameterControlRuleBaseSchema.omit({
    tbm_parameter_id: true,
    description: true
}).safeExtend({  
    parameter_code: parameterCodeSchema,
    parameter_name: nameSchema,
    parameter_unit: z.string().nullable(),
    exclude_zero: z.boolean()
})

export type AssignmentParameterControlRuleItem = z.infer<
    typeof assignmentParameterControlRuleItemSchema
>