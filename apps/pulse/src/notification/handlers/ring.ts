import type { PulseEvent } from "../types"
import { notificationEventRepository } from "../repository"
import { getRingExcavationStats } from "../services"
import { formatDuration } from "@workspace/shared/utils"

type RingChangedEvent = Extract<PulseEvent, { type: "ring.changed" }>

export async function handleRingChanged(
  event: RingChangedEvent
): Promise<void> {
  const {
    recordId,
    assignment,
    tbmCode,
    previousRing,
    currentRing,
    occurredAt,
  } = event

  const dedupKey = ["ring.changed", assignment.id, recordId].join(":")

  const ringPhases = await getRingExcavationStats({
    p_assignment_id: assignment.id,
    p_ring_nos: [previousRing],
  })

  const ringPhase = ringPhases.find((item) => item.ring_no === previousRing)

  if (!ringPhase) {
    throw new Error(`Ring stats not found: ${previousRing}`)
  }

  const payload = {
    tbm_code: tbmCode,
    tbm_name: assignment.tbm.name,
    project_name: assignment.project.name!,
    tunnel_id: assignment.tunnel_id,
    tunnel_name: assignment.tunnel.name!,

    ...ringPhase,

    total_duration: formatDuration(ringPhase.total_seconds),

    unknown_duration: formatDuration(ringPhase.unknown_seconds),

    waiting_duration: formatDuration(ringPhase.waiting_seconds),

    excavation_duration: formatDuration(ringPhase.excavation_seconds),

    segment_erection_duration: formatDuration(
      ringPhase.segment_erection_seconds
    ),

    effective_excavation_duration: formatDuration(
      ringPhase.effective_excavation_seconds
    ),

    effective_excavation_rate:
      ringPhase.excavation_seconds > 0
        ? (
            (ringPhase.effective_excavation_seconds /
              ringPhase.excavation_seconds) *
            100
          ).toFixed(1)
        : "0.0",
  }

  await notificationEventRepository.createIfNotExists({
    dedup_key: dedupKey,
    domain_code: "tbm",
    event_category_code: "production",
    event_type_code: "ring",
    source_code: "tbm_pulse",
    source_entity_type: "ring-phase-records",
    source_id: String(recordId),
    level: "info",
    project_id: assignment?.project?.id!,
    occurred_at: occurredAt,
    payload: payload,
    processed_at: null,
    retry_count: 0,
    processing_error: null,
  })
  console.log(`[Notification] ${tbmCode} 掘进结束，进入拼装`)

  // TODO: 根据通知策略判断是否需要生成通知事件
  // await notificationEventRepository.create(...)
}
