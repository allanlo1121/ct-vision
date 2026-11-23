import { ALARM_NOTIFICATION_CONFIG as CONFIG } from "./config"
import type { NotificationPolicyBase, NotificatonDedupMode } from "@workspace/tbm-core/parameter"
export type AlarmSampleResult =
    | {
        status: "insufficient"
        count: number
    }
    | {
        status: "low_deviation" | "normal" | "suspicious"
        count: number
        average: number
        deviation: number
    }

type SampleRow = {
    sampled_at: string
    [key: string]: string | number | null
}


// 同一任务、参数、等级、固定时间窗口只生成一条事件

export function createAlarmDedupKey(
    assignmentId: string,
    parameterCode: string,
    severity: number,
    occurredAt: string,
    dedupMode: NotificatonDedupMode,
    dedupWindowMs?: number
): string {
    const timestamp = Date.parse(occurredAt)

    if (!Number.isFinite(timestamp)) {
        throw new Error("Invalid alarm occurredAt")
    }

    const prefix = [
        "alarm.detected",
        assignmentId,
        parameterCode,
        severity,
    ].join(":")

    switch (dedupMode) {
        case "calendar_day": {
            // 北京时间自然日
            const dateKey = new Date(timestamp + 8 * 60 * 60 * 1000)
                .toISOString()
                .slice(0, 10)

            return `${prefix}:calendar_day:${dateKey}`
        }

        case "fixed_window": {
            if (
                !Number.isSafeInteger(dedupWindowMs) ||
                dedupWindowMs! <= 0
            ) {
                throw new Error("Invalid dedupWindowMs")
            }

            const windowIndex = Math.floor(
                timestamp / dedupWindowMs!
            )

            return `${prefix}:fixed_window:${windowIndex}`
        }
    }
}