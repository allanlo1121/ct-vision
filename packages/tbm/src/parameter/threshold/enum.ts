import { z } from "zod"

export const thresholdTypeSchema = z
    .enum(["upper", "lower", "deviation"])
    .meta({
        title: "阈值类型",
        description: "报警阈值判断方式",
    })

export type ThresholdType = z.infer<typeof thresholdTypeSchema>

export const thresholdTypeLabels = {
    upper: "上限",
    lower: "下限",
    deviation: "偏差",
} as const satisfies Record<ThresholdType, string>

export const thresholdTypeOptions = thresholdTypeSchema.options.map((value) => ({
    value,
    label: thresholdTypeLabels[value]
}))
