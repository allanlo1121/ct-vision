
import { z } from "zod"
import { parameterCodeSchema, parameterControlDefaultRuleBaseSchema } from "@workspace/tbm-core/parameter"
import type { Aggregation, ParameterCode } from "@workspace/tbm-core/parameter"
// 1. RPC 原始参数统计
export const ringParameterRawStatsSchema = z.object({
    parameter_code: parameterCodeSchema,

    avg: z.number().nullable().describe("平均值"),
    min: z.number().nullable().describe("最小值"),
    max: z.number().nullable().describe("最大值"),
    non_zero_avg: z.number().nullable().describe("非零平均值"),

    sample_count: z.number().int().nonnegative().describe("样本非空数量"),
    total_count: z.number().int().nonnegative().describe("总数量"),
})

export type RingParameterRawStats =
    z.infer<typeof ringParameterRawStatsSchema>

export const ringParameterControlSchema = parameterControlDefaultRuleBaseSchema.pick({
    min_value: true,
    max_value: true,
    aggregation: true,
    exclude_zero: true,
})


// 2. 参数控制信息
export type RingParameterControl = z.infer<typeof ringParameterControlSchema>

export const ringParameterStatsSchema = z.object({
    parameter_code: parameterCodeSchema,

    parameter_name: z.string().describe("参数名称"),
    unit: z.string().nullable().describe("单位"),

    stats: ringParameterRawStatsSchema.omit({ parameter_code: true }).describe("参数统计信息"),

    control: ringParameterControlSchema.nullable().describe("参数控制信息"),
})

export type RingParameterStats = z.infer<typeof ringParameterStatsSchema>


export const ringPhaseStatsSchema = z.object({
    ringNo: z.number().describe("环号"),
    excavationSeconds: z.number().describe("掘进时间（秒）"),
    segmentErectionSeconds: z.number().describe("拼装时间（秒）"),
    stoppedSeconds: z.number().describe("停机时间（秒）"),
    totalSeconds: z.number().describe("总时间（秒）"),
})

export type RingPhaseStats = z.infer<typeof ringPhaseStatsSchema>


export const ringStatsSummarySchema = z.object({
    ring: ringPhaseStatsSchema.describe("环信息"),
    parameters: z.array(ringParameterStatsSchema).describe("参数统计信息"),
})

export type RingStatsSummary = z.infer<typeof ringStatsSummarySchema>

