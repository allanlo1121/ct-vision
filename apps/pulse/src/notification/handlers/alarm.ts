import type { PulseEvent } from "../types"


import { realdataRepository } from "../../ingestion/repositories/realdata.repository"
import { notificationEventRepository } from "../repository"

import { ALARM_NOTIFICATION_CONFIG as CONFIG } from "./config"
import {
    evaluateAlarmSamples,
    createAlarmDedupKey,
} from "./utils"

type AlarmDetectedEvent = Extract<
    PulseEvent,
    { type: "alarm.detected" }
>

export async function handleAlarmDetected(
    event: AlarmDetectedEvent
): Promise<void> {
    const {
        alarmId,
        assignment,
        tbmCode,
        parameterCode,
        value,
        severity,
        occurredAt,
    } = event

    const assignmentId = assignment.id

    // =========================================
    // 1. 创建普通报警事件去重 Key
    // =========================================
    const dedupKey = createAlarmDedupKey(
        assignmentId,
        parameterCode,
        severity,
        occurredAt
    )

    // =========================================
    // 2. 已生成过相同通知事件，直接跳过
    // =========================================
    const exists = await notificationEventRepository.existsByDedupKey(
        dedupKey
    )

    if (exists) return



    // =========================================
    // 4. 查询过去 5 分钟的实时数据
    // =========================================
    const startAt = new Date(
        Date.parse(occurredAt) - CONFIG.analysisWindowMs
    ).toISOString()

    const rows = await realdataRepository.findByTimeRange({
        tbmCode,
        assignmentId,
        parameterCodes: [parameterCode],
        startAt,
        endAt: occurredAt,
    })

    // =========================================
    // 5. 样本及可疑偏差判断
    // =========================================
    const result = evaluateAlarmSamples(
        rows,
        parameterCode,
        value,
        occurredAt
    )

    if (result.status === "insufficient" || result.status === "low_deviation") {
        console.warn("[Notification] Insufficient samples", {
            tbmCode,
            parameterCode,
            count: result.count,
        })

        return
    }

    // =========================================
    // 6. 可疑数据处理
    // =========================================
    if (result.status === "suspicious") {
        // 生成可疑事件，等待后续复核
        const holdId =
            await notificationEventRepository.createIfNotExists({
                dedup_key: dedupKey,
                source_type_code: "parameter",
                source_id: String(alarmId),
                event_type_code: "alarm_suspicious",
                level: "warning",
                organization_id: assignment.organization_id,
                project_id: assignment.project_id,
                occurred_at: occurredAt,

                payload: {
                    tbm_code: tbmCode,
                    assignment_id: assignmentId,
                    parameter_code: parameterCode,
                    severity,
                    value,
                    average: result.average,
                    deviation: result.deviation,
                    sample_count: result.count,
                    reason: "suspicious_value",
                },

                processed_at: null,
                retry_count: 0,
                processing_error: null,
            })


        console.warn("[Notification] Suspicious alarm", {
            tbmCode,
            parameterCode,
            value,
            average: result.average,
            deviation: result.deviation,
        })

        return
    }

    // =========================================
    // 7. 正常报警：创建通知事件
    // =========================================
    const created =
        await notificationEventRepository.createIfNotExists({
            dedup_key: dedupKey,

            source_type_code: "parameter",
            source_id: String(alarmId),
            event_type_code: "alarm",
            level: severity === 3 ? "error" : "warning",

            organization_id: assignment.organization_id,
            project_id: assignment.project_id,
            occurred_at: occurredAt,

            payload: {
                tbm_code: tbmCode,
                assignment_id: assignmentId,
                parameter_code: parameterCode,
                severity,
                value,
                average: result.average,
                deviation: result.deviation,
                sample_count: result.count,
            },

            processed_at: null,
            retry_count: 0,
            processing_error: null,
        })

    if (!created) return

    console.log("[Notification] Alarm event created", {
        tbmCode,
        parameterCode,
        severity,
        value,
        average: result.average,
    })
}
