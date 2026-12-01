import type { PulseEvent } from "../types"
import { notificationEventRepository } from "../repository"

type PhaseChangedEvent = Extract<PulseEvent, { type: "phase.changed" }>

export async function handlePhaseChanged(
  event: PhaseChangedEvent
): Promise<void> {
  const {
    recordId,
    assignment,
    tbmCode,
    ringNo,
    previousPhase,
    currentPhase,
    occurredAt,
  } = event

  const payload = {
    tbm_code: tbmCode,
    ring_no: ringNo,
    previous_phase: previousPhase,
    current_phase: currentPhase,
    tbm_name: assignment.tbm.name,
    project_name: assignment.project.name!,
    tunnel_id: assignment.tunnel_id,
    tunnel_name: assignment.tunnel.full_name!,
    total_rings: assignment.tunnel.end_ring,
  }

  await notificationEventRepository.createIfNotExists({
    dedup_key: ["phase.changed", assignment.id, recordId].join(":"),
    domain_code: "tbm",
    event_category_code: "production",
    event_type_code: "phase_changed",
    source_code: "ct-pulse",
    source_entity_type: "ring_phase_records",
    source_id: String(recordId),
    level: "info",
    organization_id: assignment?.organization?.id ?? null,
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
