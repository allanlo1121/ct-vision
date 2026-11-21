import { z } from "zod"

export const advanceDirectionSchema = z.enum([
    "increasing", // 小里程往大里程
    "decreasing", // 大里程往小里程
])

export type AdvanceDirection = z.infer<typeof advanceDirectionSchema>

export const advanceDirectionLabels = {
    increasing: "正向",
    decreasing: "逆向",
} as const satisfies Record<AdvanceDirection, string>

export const advanceDirectionOptions = advanceDirectionSchema.options.map(
    (value) => ({
        value,
        label: advanceDirectionLabels[value],
    })
)
