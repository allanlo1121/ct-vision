import { z } from "zod"
import { nameSchema, serialIdSchema, timestampSchema } from "@workspace/shared"
import { aggregationSchema } from "./enum"
import { parameterBaseSchema } from "../schema";
import { severitySchema } from "../enum";


// 基础 Schema
export const parameterControlDefaultRuleBaseSchema = z.object({

    parameter_code: z.string().min(1).describe("参数编码"),

    aggregation: aggregationSchema.describe("聚合方式"),

    target_value: z.number().nullable().describe("目标值"),
    min_value: z.number().nullable().describe("控制下限"),
    max_value: z.number().nullable().describe("控制上限"),

    description: z.string().nullable().describe("描述"),

    exclude_zero: z.boolean().describe("是否排除零值")


})

// 数据库完整 Schema
export const parameterControlDefaultRuleSchema =
    parameterControlDefaultRuleBaseSchema.safeExtend({
        id: serialIdSchema,
        is_enabled: z.boolean()
    })

export const parameterControlDefaultRuleWithAuditSchema = parameterControlDefaultRuleSchema.safeExtend({
    created_at: timestampSchema,
    updated_at: timestampSchema,
})

// 新增 Schema
export const createParameterControlDefaultRuleSchema =
    parameterControlDefaultRuleBaseSchema
        .extend({
            aggregation: aggregationSchema.default("avg"),

            is_enabled: z.boolean().default(true),

            target_value: z.number().nullable().default(null),
            min_value: z.number().nullable().default(null),
            max_value: z.number().nullable().default(null),

            description: z.string().nullable().default(null),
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
export const updateParameterControlDefaultRuleSchema =
    parameterControlDefaultRuleBaseSchema.partial()
// 类型
export type ParameterControlDefaultRuleBase = z.infer<
    typeof parameterControlDefaultRuleBaseSchema
>
export type ParameterControlDefaultRule = z.infer<
    typeof parameterControlDefaultRuleSchema
>

export type CreateParameterControlDefaultRuleInput = z.input<
    typeof createParameterControlDefaultRuleSchema
>

export type CreateParameterControlDefaultRuleOutput = z.output<
    typeof createParameterControlDefaultRuleSchema
>

export type UpdateParameterControlDefaultRuleInput = z.input<
    typeof updateParameterControlDefaultRuleSchema
>

export type UpdateParameterControlDefaultRuleOutput = z.output<
    typeof updateParameterControlDefaultRuleSchema
>

// 单条导入记录
export const importParameterControlDefaultRuleItemSchema =
    createParameterControlDefaultRuleSchema

// 批量导入
export const importParameterControlDefaultRuleSchema = z.object({
    items: z.array(importParameterControlDefaultRuleItemSchema).min(1),
})

export type ImportParameterControlDefaultRuleInput = z.input<
    typeof importParameterControlDefaultRuleSchema
>

export type ImportParameterControlDefaultRuleOutput = z.output<
    typeof importParameterControlDefaultRuleSchema
>

export const parameterControlDefaultRuleWithBaseSchema = parameterControlDefaultRuleBaseSchema.safeExtend({
    id: serialIdSchema,
    parameter: parameterBaseSchema
})

export type ParameterControlDefaultRuleWithBase = z.infer<
    typeof parameterControlDefaultRuleWithBaseSchema
>

export const parameterControlDefaultRuleListItemSchema = parameterControlDefaultRuleBaseSchema.extend({
    id: serialIdSchema.nullable(),
    target_value: z.number().nullable(),
    severity: severitySchema.nullable(),
    aggregation: aggregationSchema.nullable(),
    min_value: z.number().nullable(),
    max_value: z.number().nullable(),
    parameter_name: nameSchema,
    is_enabled: z.boolean().nullable(),
    ...parameterBaseSchema.omit({
        code: true,
        name: true,
        description: true,
    }).shape
})

export type ParameterControlDefaultRuleListItem = z.infer<typeof parameterControlDefaultRuleListItemSchema>

export const createParameterControlDefaultRuleDefaults = {
    parameter_code: "",  
    aggregation: "avg",
    is_enabled: true,
    target_value: 0,
    min_value: 0,
    max_value: 0,
    description: null,
    exclude_zero: false

} satisfies CreateParameterControlDefaultRuleInput



export const parameterControlRuleItemSchema = parameterControlDefaultRuleBaseSchema.omit({
    description: true
}).extend({
    parameter_name: nameSchema,
    parameter_unit: z.string().nullable(),
})


export type ParameterControlRuleItem = z.infer<typeof parameterControlRuleItemSchema>