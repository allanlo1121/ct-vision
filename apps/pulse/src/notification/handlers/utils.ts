import { ALARM_NOTIFICATION_CONFIG as CONFIG } from "./config"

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

export function evaluateAlarmSamples(
    rows: SampleRow[],
    parameterCode: string,
    currentValue: number,
    occurredAt: string
): AlarmSampleResult {
    const endMs = Date.parse(occurredAt)
    const startMs = endMs - CONFIG.analysisWindowMs

    // 排除当前采样，只统计之前的有效数据
    const samples = rows
        .map((row) => ({
            time: Date.parse(row.sampled_at),
            value: row[parameterCode],
        }))
        .filter(
            (item): item is { time: number; value: number } =>
                Number.isFinite(item.time) &&
                item.time >= startMs &&
                item.time < endMs &&
                typeof item.value === "number" &&
                Number.isFinite(item.value)
        )
        .sort((a, b) => a.time - b.time)

    const count = samples.length

    if (count < CONFIG.minSampleCount) {
        return { status: "insufficient", count }
    }

    // 检查历史数据是否覆盖足够长的时间
    const coverage =
        samples[count - 1].time - samples[0].time

    if (coverage < CONFIG.minCoverageMs) {
        return { status: "insufficient", count }
    }

    const average =
        samples.reduce((sum, item) => sum + item.value, 0) /
        count

    const deviation = Math.abs(currentValue - average)
    let status: "low_deviation" | "normal" | "suspicious"
    if (deviation < CONFIG.minDeviation) {
        status = "low_deviation"
    } else if (deviation > CONFIG.maxDeviation) {
        status = "suspicious"
    } else {
        status = "normal"
    }


    return {
        status,
        count,
        average,
        deviation,
    }
}

// 同一任务、参数、等级、固定时间窗口只生成一条事件
export function createAlarmDedupKey(
    assignmentId: string,
    parameterCode: string,
    severity: number,
    occurredAt: string
): string {
    const timestamp = Date.parse(occurredAt)

    if (!Number.isFinite(timestamp)) {
        throw new Error("Invalid alarm occurredAt")
    }

    const windowIndex = Math.floor(
        timestamp / CONFIG.dedupWindowMs
    )

    return [
        "alarm.detected",
        assignmentId,
        parameterCode,
        severity,
        windowIndex,
    ].join(":")
}