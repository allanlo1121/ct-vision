import { z } from "zod"

import {
  tbmCodeSchema,
  timestampSchema,
  ringNoSchema,
  uuidSchema,
  serialIdSchema,
  auditSchema,
  chainageSchema,
} from "@workspace/shared/schemas"

import { tbmPhaseTypeSchema } from "./enum"
import { tbmProcessingErrorCodeSchema } from "../processing-error"

export const ringPhaseRecordBaseSchema = z.object({
  tbm_code: tbmCodeSchema.meta({
    title: "TBM编码",
    description: "TBM的唯一编码",
  }),

  assignment_id: uuidSchema.meta({
    title: "任务ID",
    description: "所属任务的唯一ID",
  }),

  ring_no: ringNoSchema.meta({
    title: "环号",
    description: "掘进环号",
  }),

  start_chainage: chainageSchema.nullable(),

  end_chainage: chainageSchema.nullable(),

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

export const ringPhaseRecordSchema = ringPhaseRecordBaseSchema.safeExtend({
  id: serialIdSchema.meta({
    title: "ID",
    description: "记录的唯一ID",
  }),
})

export const ringPhaseRecordWithAuditSchema = ringPhaseRecordSchema.safeExtend(
  auditSchema.shape
)

export const createRingPhaseRecordSchema = ringPhaseRecordBaseSchema

export const updateRingPhaseRecordSchema = ringPhaseRecordBaseSchema.partial()

export type RingPhaseRecord = z.infer<typeof ringPhaseRecordSchema>

export type RingPhaseRecordBase = z.infer<typeof ringPhaseRecordBaseSchema>

export type CreateRingPhaseRecordInput = z.input<
  typeof createRingPhaseRecordSchema
>

export type UpdateRingPhaseRecordInput = z.input<
  typeof updateRingPhaseRecordSchema
>

export type RingPhaseRecordFields = keyof z.infer<typeof ringPhaseRecordSchema>

export const applyRingPhaseSchema = ringPhaseRecordBaseSchema
  .pick({
    tbm_code: true,
    assignment_id: true,
    ring_no: true,
    tbm_phase_type: true,
    start_chainage: true,
    started_at: true,
  })

export type ApplyRingPhaseInput = z.infer<typeof applyRingPhaseSchema>

export const applyRingPhaseResultSchema = z.object({
  inserted: z.boolean(),

  recordId: z.number().int().nullable(),

  previousRing: z.number().int().nullable(),

  previousPhase: ringPhaseRecordBaseSchema.shape.tbm_phase_type.nullable(),

  ringChanged: z.boolean(),

  phaseChanged: z.boolean(),

  error: tbmProcessingErrorCodeSchema.nullable(),
})

export type ApplyRingPhaseResult = z.infer<typeof applyRingPhaseResultSchema>


export const ringPhaseItemSchema = ringPhaseRecordBaseSchema.pick({
  tbm_phase_type: true,
  started_at: true,
  ended_at: true,
})

export type RingPhaseItem = z.infer<typeof ringPhaseItemSchema>