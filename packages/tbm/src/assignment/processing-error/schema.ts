import { z } from "zod"

import {
  tbmCodeSchema,
  timestampSchema,
  uuidSchema,
  serialIdSchema,

} from "@workspace/shared/schemas"
import { processingErrorStatusSchema } from "./enum"

export const processingErrorBaseSchema = z.object({

  tbm_code: tbmCodeSchema.meta({
    title: "TBM编码",
    description: "所属TBM的唯一编码",
  }),

  assignment_id: uuidSchema.nullable().meta({
    title: "任务ID",
    description: "所属任务的唯一ID",
  }),

  error_code: z.string().meta({
    title: "错误编码",
    description: "处理错误的唯一编码",
  }),

  error_message: z.string().meta({
    title: "错误信息",
    description: "处理错误的详细信息",
  }),
  occurred_at: timestampSchema.meta({
    title: "发生时间",
    description: "处理错误发生的时间",
  }),
  status: processingErrorStatusSchema.meta({
    title: "状态",
    description: "处理错误的状态",
  }),

})

export const processingErrorSchema = processingErrorBaseSchema.safeExtend({
  id: serialIdSchema,
  created_at: timestampSchema.meta({
    title: "创建时间",
    description: "处理错误的创建时间",
  }),
})

export const createProcessingErrorSchema = processingErrorBaseSchema


export const updateProcessingErrorSchema = processingErrorBaseSchema
  .partial()

export type ProcessingError = z.infer<typeof processingErrorSchema>

export type ProcessingErrorBase = z.infer<typeof processingErrorBaseSchema>

export type CreateProcessingErrorInput = z.input<
  typeof createProcessingErrorSchema
>

export type UpdateProcessingErrorInput = z.input<
  typeof updateProcessingErrorSchema
>

export type ProcessingErrorFields = keyof z.infer<typeof processingErrorSchema>

