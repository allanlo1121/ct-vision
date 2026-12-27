// import { z } from "zod"


// export const anomalyRuleTypeSchema = z.enum([
//     "mean_deviation",
//     "sudden_change",
//     "range",
//     "stuck_value",
// ])

// export type AnomalyRuleType =
//     z.infer<typeof anomalyRuleTypeSchema>


// export const anomalyRuleTypeLabels = {
//     mean_deviation: "均值偏差",
//     sudden_change: "突变",
//     range: "范围",
//     stuck_value: "固定值",
// } as const satisfies Record<AnomalyRuleType, string>

// export const anomalyRuleTypeOptions = anomalyRuleTypeSchema.options.map((value) => ({
//     value,
//     label: anomalyRuleTypeLabels[value]
// }))