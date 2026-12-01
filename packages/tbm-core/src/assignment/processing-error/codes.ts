import { z } from "zod"

export const tbmProcessingErrorCodeSchema = z.enum([
  // 基础数据异常
  "INVALID_TBM_CODE",
  "INVALID_SAMPLED_AT",
  "SAMPLED_AT_ROLLBACK",
  "INVALID_REALDATA",

  // 施工任务异常
  "INVALID_ASSIGNMENT",
  "ASSIGNMENT_MISMATCH",

  // 环号异常
  "RING_NO_MISSING",
  "RING_NO_OUT_OF_RANGE",
  "RING_NO_ROLLBACK",
  "RING_NO_JUMP",

  // 施工阶段异常
  "UNKNOWN_TBM_PHASE",

  // 处理器异常
  "PROCESSOR_FAILED",
])

export type TbmProcessingErrorCode = z.infer<
  typeof tbmProcessingErrorCodeSchema
>