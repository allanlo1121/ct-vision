// import { z } from "zod"

// export const anomalyStatusSchema = z.enum([
//   "insufficient_data",
//   "normal",
//   "suspicious",
// ])

// export type AnomalyStatus = z.infer<typeof anomalyStatusSchema>

// export const anomalyStatusLabels = {
//   insufficient_data: "数据不足",
//   normal: "正常",
//   suspicious: "可疑",
// } as const satisfies Record<AnomalyStatus, string>

// export const anomalyStatusOptions = anomalyStatusSchema.options.map(
//   (value) => ({
//     value,
//     label: anomalyStatusLabels[value],
//   })
// )

