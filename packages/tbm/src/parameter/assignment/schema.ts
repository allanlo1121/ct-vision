import { z } from "zod"
import { serialIdSchema, timestampSchema, uuidSchema } from "@workspace/shared"



// 基础 Schema
export const assignmentParameterBaseSchema = z.object({

    assignment_id: uuidSchema,
    tbm_parameter_id: serialIdSchema,
    is_enabled: z.boolean(),
})

// 数据库完整 Schema
export const assignmentParameterSchema =
    assignmentParameterBaseSchema.safeExtend({
        id: serialIdSchema,
        created_at: timestampSchema,
        updated_at: timestampSchema,
    })

export const createAssignmentParameterSchema = assignmentParameterBaseSchema
    .extend({
        is_enabled: z.boolean().default(true),
    })


// 修改 Schema
export const updateAssignmentParameterSchema =
    assignmentParameterBaseSchema.partial()
// 类型
export type AssignmentParameterBase = z.infer<
    typeof assignmentParameterBaseSchema
>
export type AssignmentParameter = z.infer<
    typeof assignmentParameterSchema
>

export type CreateAssignmentParameterInput = z.input<
    typeof createAssignmentParameterSchema
>

export type CreateAssignmentParameterOutput = z.output<
    typeof createAssignmentParameterSchema
>

export type UpdateAssignmentParameterInput = z.input<
    typeof updateAssignmentParameterSchema
>

export type UpdateAssignmentParameterOutput = z.output<
    typeof updateAssignmentParameterSchema
>

// 单条导入记录
export const importParameterBindingItemSchema =
    createAssignmentParameterSchema

// 批量导入
export const importParameterBindingSchema = z.object({
    items: z.array(importParameterBindingItemSchema).min(1),
})

export type ImportParameterBindingInput = z.input<
    typeof importParameterBindingSchema
>

export type ImportParameterBindingOutput = z.output<
    typeof importParameterBindingSchema
>


import { tbmParameterBaseSchema } from "../tbm-parameter.schemas";

export const assignmentParameterWithBaseSchema =
    tbmParameterBaseSchema.extend({
        assignment_id: uuidSchema.nullable(),
        is_enabled: z.boolean(),
        parameter_name: z.string(),
        parameter_unit: z.string(),
    })

export type AssignmentParameterWithBase =
    z.infer<typeof assignmentParameterWithBaseSchema>
