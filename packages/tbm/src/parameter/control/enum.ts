import { z } from "zod"

// 参数统计方法
export const aggregationSchema = z.enum([
    "avg",
    "min",
    "max",
    "sum",
    "delta",
    "last",
])

export type Aggregation = z.infer<typeof aggregationSchema>


export const aggregationStatusLabels = {
    avg: "平均值",
    min: "最小值",
    max: "最大值",
    sum: "总和",
    delta: "增量",
    last: "最后值",
} as const satisfies Record<Aggregation, string>


export const aggregationOptions = aggregationSchema.options.map(
    (value) => ({
        value,
        label: aggregationStatusLabels[value],
    })
)



