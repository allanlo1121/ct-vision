import type { PulseEvent } from "../types"
import { notificationEventRepository, ringRepository } from "../repository"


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

  const ringPhases = await ringRepository.findPhaseRecords({
    tbmCode,
    assignmentId: assignment.id,
    ringNo: previousRing,
  })

  const { startedAt, endedAt } = ringPhases.reduce<{
    startedAt: string | null
    endedAt: string | null
  }>(
    (acc, phase) => {
      if (
        acc.startedAt === null ||
        Date.parse(phase.started_at) < Date.parse(acc.startedAt)
      ) {
        acc.startedAt = phase.started_at
      }

      if (
        phase.ended_at !== null &&
        (acc.endedAt === null ||
          Date.parse(phase.ended_at) > Date.parse(acc.endedAt))
      ) {
        acc.endedAt = phase.ended_at
      }

      return acc
    },
    {
      startedAt: null,
      endedAt: null,
    }
  )

  const payload = {
    tbm_code: tbmCode,
    tbm_name: assignment.tbm.name,
    project_name: assignment.project.name!,
    tunnel_id: assignment.tunnel_id,
    tunnel_name: assignment.tunnel.full_name!,
    ring_no: previousRing,
    started_at: startedAt,
    ended_at: endedAt,
    ringPhases: ringPhases,
  }

  await notificationEventRepository.createIfNotExists({
    dedup_key: dedupKey,
    domain_code: "tbm",
    event_category_code: "production",
    event_type_code: "ring",
    source_code: "ct-pulse",
    source_entity_type: "ring-phase-records",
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
