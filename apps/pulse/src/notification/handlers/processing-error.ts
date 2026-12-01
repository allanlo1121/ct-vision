import type { PulseEvent } from "../types"
import { notificationEventRepository } from "../repository"

type RingErrorEvent = Extract<PulseEvent, { type: "processing.error" }>

export async function handleProcessingError(
  event: RingErrorEvent
): Promise<void> {
  const { assignment, tbmCode, errorId, errorCode, occurredAt } = event

  // 有错误才处理
  if (!errorCode) return

  const dedupKey = ["processing.error", tbmCode, errorId].join(":")

  const payload = {
    tbm_code: tbmCode,
    errorCode: errorCode,
  }

  await notificationEventRepository.createIfNotExists({
    dedup_key: dedupKey,
    domain_code: "tbm",
    event_category_code: "proecessing",
    event_type_code: "error",
    source_code: "ct-pulse",
    source_entity_type: "processing-errors",
    source_id: String(errorId),
    level: "error",
    organization_id: assignment?.organization?.id ?? null,
    project_id: assignment?.project?.id!,
    occurred_at: occurredAt,
    payload: payload,
    processed_at: null,
    retry_count: 0,
    processing_error: null,
  })

  console.log(`[Notification] ${tbmCode} 错误: ${errorCode}`)

  // TODO: 根据通知策略判断是否需要生成通知事件
  // await notificationEventRepository.create(...)
}
