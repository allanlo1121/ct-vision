
import { CreateProcessingErrorInput } from "@workspace/tbm-core/assignment"
import type { ReportProcessingErrorInput } from "./types"

import { processingErrorRepository } from "./repository"
import { pulseEventBus } from "../../notification/event-bus"


export async function reportProcessingError({
    tbmCode,
    assignment,
    errorCode,
    errorMessage,
    occurredAt = new Date().toISOString(),
}: ReportProcessingErrorInput): Promise<void> {

    const input: CreateProcessingErrorInput = {
        tbm_code: tbmCode,
        assignment_id: assignment?.id ?? null,
        error_code: errorCode,
        error_message: errorMessage,
        occurred_at: occurredAt,
        review_status: "pending",
    }

    // 1. 保存错误记录
    const processingError =
        await processingErrorRepository.create(input)

    // 2. 发布事件
    pulseEventBus.publish({
        type: "processing.error",
        assignment: assignment ?? undefined,
        errorId: processingError.id,
        tbmCode: tbmCode,
        error: errorCode,
        occurredAt,
    })
}