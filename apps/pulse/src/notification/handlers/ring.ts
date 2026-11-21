
import type { PulseEvent } from "../types"
import { notificationEventRepository } from "../repository"

type RingErrorEvent = Extract<
    PulseEvent,
    { type: "ring.error" }
>

export async function handleRingError(
    event: RingErrorEvent
): Promise<void> {
    const {
        assignment,
        tbmCode,
        errorId,
        ringNo,
        error,
        occurredAt,
    } = event

    // 有错误才处理
    if (!error) return

    const dedupKey = [
        "processing.error",
        assignment.id,
        ringNo,
    ].join(":")

    const payload = {
        tbm_code: tbmCode,
        ring_no: ringNo,
        message: error
    }


    await notificationEventRepository.createIfNotExists({
        dedup_key: dedupKey,
        source_type_code: "tbm",
        source_id: String(errorId),
        event_type_code: "fault",
        level: "error",
        organization_id: assignment?.organization?.id ?? null,
        project_id: assignment?.project?.id!,
        occurred_at: occurredAt,
        payload: payload,
        processed_at: null,
        retry_count: 0,
        processing_error: null
    })

    console.log(
        `[Notification] ${tbmCode} 环号 ${ringNo} 错误: ${error}`
    )

    // TODO: 根据通知策略判断是否需要生成通知事件
    // await notificationEventRepository.create(...)
}


type RingChangedEvent = Extract<
    PulseEvent,
    { type: "ring.changed" }
>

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

    // 状态未变化，不处理
    if (previousRing === currentRing) return

    // 掘进 → 拼装
    if (
        previousRing < currentRing
    ) {
        const dedupKey = [
            "ring.changed",
            assignment.id,
            previousRing,
            currentRing
        ].join(":")

        const payload = {
            tbm_code: tbmCode,
            ring_no: currentRing,
            message: `环号 ${currentRing} 变化：${previousRing} → ${currentRing}`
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