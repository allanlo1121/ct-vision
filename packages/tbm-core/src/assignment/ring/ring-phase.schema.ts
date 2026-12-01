import { z } from "zod"
import {
  ApiSuccessSchema,
  ringNoSchema,
  tbmCodeSchema,
  timestampSchema,
} from "@workspace/shared"
import { tbmPhaseTypeSchema } from "../processing-error"

export const queryRingPhaseSchema = z
  .object({
    tbmCode: tbmCodeSchema.describe("盾构机编号"),
    assignmentId: z.string().describe("作业ID"),
    ringNo: ringNoSchema.describe("环号"),
  })

export const ringTbmPhaseItemSchema = z.object({
  tbm_phase_type: tbmPhaseTypeSchema.meta({
    title: "盾构施工阶段",
    description: "盾构施工阶段类型编码",
  }),

  started_at: timestampSchema.meta({
    title: "开始时间",
    description: "施工阶段的开始时间",
  }),
  ended_at: timestampSchema.nullable().meta({
    title: "结束时间",
    description: "施工阶段的结束时间",
  }),
})

export const ringPhaseResultSchema = z.object({
  tbmCode: tbmCodeSchema.describe("盾构机编号"),
  assignmentId: z.string().describe("作业ID"),
  ringNo: ringNoSchema.describe("环号"),
  items: z.array(ringTbmPhaseItemSchema).describe("返回细目"),
})

// 原始输入类型：允许省略有默认值的 tbmCodes
export type GetRingPhaseInput = z.input<typeof queryRingPhaseSchema>

// 解析后的输入类型：tbmCodes 一定是数组
export type GetRingPhaseParams = z.output<typeof queryRingPhaseSchema>

export type RingPhaseItem = z.infer<typeof ringTbmPhaseItemSchema>

export type RingPhaseResult = z.infer<typeof ringPhaseResultSchema>

export const RingPhaseResponseSchema = ApiSuccessSchema(ringPhaseResultSchema)
