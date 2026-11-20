import type { PulseEvent } from "../types"
import { notificationEventRepository } from "../repository"

type PhaseChangedEvent = Extract<
    PulseEvent,
    { type: "phase.changed" }
>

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

    // 状态未变化，不处理
    if (previousPhase === currentPhase) return

    // 掘进 → 拼装
    if (
        previousPhase === "excavation" &&
        currentPhase === "segment_erection"
    ) {
        const dedupKey = [
            "phase.changed",
            assignment.id,
            ringNo,
            currentPhase
        ].join(":")

        const payload = {
            tbm_code: tbmCode,
            ring_no: ringNo,
            message: `环号 ${ringNo} 阶段变化：${previousPhase} → ${currentPhase}`
        }


        await notificationEventRepository.createIfNotExists({
            dedup_key: dedupKey,
            source_type_code: "tbm",
            source_id: String(recordId),
            event_type_code: "status_changed",
            level: "info",
            organization_id: assignment?.organization?.id ?? null,
            project_id: assignment?.project?.id!,
            occurred_at: occurredAt,
            payload: payload,
            processed_at: null,
            retry_count: 0,
            processing_error: null
        })
        console.log(
            `[Notification] ${tbmCode} 掘进结束，进入拼装`
        )

        // TODO: 根据通知策略判断是否需要生成通知事件
        // await notificationEventRepository.create(...)
    }
}