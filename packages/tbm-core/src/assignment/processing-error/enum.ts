import { z } from "zod"

export const tbmPhaseTypeSchema = z.enum([
    "excavation", // 掘进
    "segment_erection", // 管片拼装
    "waiting", // 等待
    "stopped", // 停机
    "fault", // 故障
    "cutter_change", // 换刀
    "maintenance", // 维修
    "unknown", // 未知
])

export type TbmPhaseType = z.infer<typeof tbmPhaseTypeSchema>

export const tbmPhaseTypeLabels = {
    excavation: "掘进",
    segment_erection: "管片拼装",
    waiting: "等待",
    stopped: "停机",
    fault: "故障",
    cutter_change: "换刀",
    maintenance: "维修",
    unknown: "未知",
} as const satisfies Record<TbmPhaseType, string>

export const tbmPhaseTypeOptions = tbmPhaseTypeSchema.options.map((value) => ({
    value,
    label: tbmPhaseTypeLabels[value]
}))



// export const processingErrorStatusSchema = z.enum([
//     "open",
//     "resolved",
// ])

// export type ProcessingErrorStatus =
//     z.infer<typeof processingErrorStatusSchema>

// export const processingErrorStatusLabels = {
//     open: "未处理",
//     resolved: "已处理",
// } as const satisfies Record<ProcessingErrorStatus, string>

// export const processingErrorStatusOptions = processingErrorStatusSchema.options.map((value) => ({
//     value,
//     label: processingErrorStatusLabels[value]
// }))