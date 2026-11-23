export type ProcessingErrorCode =
    | "INVALID_TBM_CODE"
    | "INVALID_SAMPLED_AT"
    | "RING_NO_MISSING"        // 环号缺失、null 或无法解析
    | "RING_NO_OUT_OF_RANGE"   // 超出隧道环号范围
    | "RING_NO_ROLLBACK"       // 环号倒退
    | "RING_NO_JUMP"           // 环号异常跳跃
    | "UNKNOWN_TBM_PHASE"
    | "INVALID_REALDATA"
    | "PROCESSOR_FAILED"


import { TbmCode } from "@workspace/shared"
import type { TbmAssignmentContext } from "@workspace/tbm-core/tbm"

export interface ReportProcessingErrorInput {
    tbmCode: TbmCode
    assignment?: TbmAssignmentContext
    errorCode: ProcessingErrorCode
    errorMessage: string
    occurredAt?: string
}