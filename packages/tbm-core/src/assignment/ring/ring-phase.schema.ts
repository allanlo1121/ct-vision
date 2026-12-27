import { z } from "zod"
import {
  ApiSuccessSchema,
  ringNoSchema,
  tbmCodeSchema,
  timestampSchema,
} from "@workspace/shared"
// import { tbmPhaseTypeSchema } from "../processing-error"

// export const queryRingPhaseSchema = z.object({
//   tbmCode: tbmCodeSchema.describe("盾构机编号"),
//   assignmentId: z.string().describe("作业ID"),
//   ringNo: ringNoSchema.describe("环号"),
// })

// export const ringTbmPhaseItemSchema = z.object({
//   tbm_phase_type: tbmPhaseTypeSchema.meta({
//     title: "盾构施工阶段",
//     description: "盾构施工阶段类型编码",
//   }),

//   started_at: timestampSchema.meta({
//     title: "开始时间",
//     description: "施工阶段的开始时间",
//   }),
//   ended_at: timestampSchema.nullable().meta({
//     title: "结束时间",
//     description: "施工阶段的结束时间",
//   }),
// })

// export const ringPhaseResultSchema = z.object({
//   tbmCode: tbmCodeSchema.describe("盾构机编号"),
//   assignmentId: z.string().describe("作业ID"),
//   ringNo: ringNoSchema.describe("环号"),
//   items: z.array(ringTbmPhaseItemSchema).describe("返回细目"),
// })

// // 原始输入类型：允许省略有默认值的 tbmCodes
// export type GetRingPhaseInput = z.input<typeof queryRingPhaseSchema>

// // 解析后的输入类型：tbmCodes 一定是数组
// export type GetRingPhaseParams = z.output<typeof queryRingPhaseSchema>

// export type RingPhaseItem = z.infer<typeof ringTbmPhaseItemSchema>

// export type RingPhaseResult = z.infer<typeof ringPhaseResultSchema>

// export const RingPhaseResponseSchema = ApiSuccessSchema(ringPhaseResultSchema)

export const ringExcavationStatsSchema = z.object({
  p_assignment_id: z.uuid().describe("作业ID"),

  p_ring_nos: z
    .array(ringNoSchema)
    .min(1)
    .describe("环号集合"),

  p_speed_parameter_code: z
    .string()
    .min(1)
    .default("s050009003")
    .describe("掘进速度参数编码"),

  p_min_excavation_speed: z
    .number()
    .nonnegative()
    .default(0)
    .describe("最小有效掘进速度"),

  p_max_hold_seconds: z
    .number()
    .int()
    .positive()
    .default(60)
    .describe("最大采样保持时长（秒）"),
})

export type RingExcavationStatsInput = z.input<typeof ringExcavationStatsSchema>
export type RingExcavationStatsParams = z.output<typeof ringExcavationStatsSchema>


export const ringExcavationStatsResultSchema = z.object({
  ring_no: ringNoSchema.describe("环号"),

  excavation_seconds: z.number().nonnegative().describe("掘进时长（秒）"),

  segment_erection_seconds: z.number().nonnegative().describe("拼装时长（秒）"),

  waiting_seconds: z.number().nonnegative().describe("等待时长（秒）"),

  unknown_seconds: z.number().nonnegative().describe("未知状态时长（秒）"),

  effective_excavation_seconds: z.number().nonnegative().describe("有效掘进时长（秒）"),

  total_seconds: z.number().nonnegative().describe("总施工时长（秒）"),
})

export type RingExcavationStatsResult = z.infer<
  typeof ringExcavationStatsResultSchema
>