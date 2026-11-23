import type { PulseEvent } from "../types"

import { roundParameterValue } from "../../utils/math"
import { notificationEventRepository } from "../repository"

import {
    createAlarmDedupKey,
} from "./utils"
import { ParameterAlarmPayload } from "@workspace/tbm-core/event"

type AlarmDetectedEvent = Extract<
    PulseEvent,
    { type: "alarm.detected" }
>
type AlarmSuspiciousEvent = Extract<
    PulseEvent,
    { type: "alarm.suspicious" }
>
export async function handleAlarmDetected(
    event: AlarmDetectedEvent
): Promise<void> {
    const {
        alarmId,
        assignment,
        parameter,
        ringNo,
        chainage,
        tbmCode,
        parameterCode,
        value,
        severity,
        occurredAt,
    } = event


    const notificationConfig = parameter.notification

    console.log("[Notification] Handling alarm detected", { alarmId, tbmCode, parameterCode, value, severity })

    // =========================================
    // 1. 创建普通报警事件去重 Key
    // =========================================
    const dedupKey = createAlarmDedupKey(
        assignment.id,
        parameterCode,
        severity,
        occurredAt,
        notificationConfig?.dedup_mode ?? "calendar_day",
        notificationConfig?.dedup_window_ms
    )

    // =========================================
    // 2. 已生成过相同通知事件，直接跳过
    // =========================================
    const exists = await notificationEventRepository.existsByDedupKey(
        dedupKey
    )

    if (exists) { console.log("[Notification] Alarm already exists", { dedupKey }); return }



    const payload: ParameterAlarmPayload = {
        tbm_code: tbmCode,
        tbm_name: assignment.tbm.name,
        project_name: assignment.project.name!,
        tunnel_id: assignment.tunnel_id,
        tunnel_name: assignment.tunnel.full_name!,
        parameter_code: parameterCode,
        severity,
        parameter_name: parameter.name,
        parameter_unit: parameter.unit,
        alarm_value: roundParameterValue(value, parameter.digits),
        ring_no: ringNo,
        chainage: chainage,
    }


    // =========================================
    // 7. 正常报警：创建通知事件
    // =========================================
    const created =
        await notificationEventRepository.createIfNotExists({
            dedup_key: dedupKey,

            source_type_code: "parameter",
            source_id: String(alarmId),
            event_type_code: parameter.subsystem_code,
            level: severity === 3 ? "error" : "warning",

            organization_id: assignment.organization?.id ?? null,
            project_id: assignment.project?.id,
            occurred_at: occurredAt,

            payload,

            processed_at: null,
            retry_count: 0,
            processing_error: null,
        })

    if (!created) return

    console.log("[Notification] Alarm event created", {
        tbmCode,
        parameterCode,
        severity,
        value
    })
}



export async function handleAlarmSuspicious(
    event: AlarmSuspiciousEvent
): Promise<void> {
    const {
        alarmId,
        assignment,
        parameter,
        ringNo,
        chainage,
        tbmCode,
        parameterCode,
        value,
        severity,
        occurredAt,
    } = event


    const notificationConfig = parameter.notification

    console.log("[Notification] Handling alarm suspicious", { alarmId, tbmCode, parameterCode, value, severity })

    // =========================================
    // 1. 创建普通报警事件去重 Key
    // =========================================
    const dedupKey = createAlarmDedupKey(
        assignment.id,
        parameterCode,
        0,
        occurredAt,
        notificationConfig?.dedup_mode ?? "calendar_day",
        notificationConfig?.dedup_window_ms
    )

    // =========================================
    // 2. 已生成过相同通知事件，直接跳过
    // =========================================
    const exists = await notificationEventRepository.existsByDedupKey(
        dedupKey
    )

    if (exists) { console.log("[Notification] Alarm already exists", { dedupKey }); return }



    const payload: ParameterAlarmPayload = {
        tbm_code: tbmCode,
        tbm_name: assignment.tbm.name,
        project_name: assignment.project.name!,
        tunnel_id: assignment.tunnel_id,
        tunnel_name: assignment.tunnel.full_name!,
        parameter_code: parameterCode,
        severity,
        parameter_name: parameter.name,
        parameter_unit: parameter.unit,
        alarm_value: roundParameterValue(value, parameter.digits),
        ring_no: ringNo,
        chainage: chainage,
    }


    // =========================================
    // 7. 正常报警：创建通知事件
    // =========================================
    const created =
        await notificationEventRepository.createIfNotExists({
            dedup_key: dedupKey,

            source_type_code: "parameter",
            source_id: String(alarmId),
            event_type_code: "alarm_suspicious",
            level: severity === 3 ? "error" : "warning",

            organization_id: assignment.organization?.id ?? null,
            project_id: assignment.project?.id,
            occurred_at: occurredAt,

            payload,

            processed_at: null,
            retry_count: 0,
            processing_error: null,
        })

    if (!created) return

    console.log("[Notification] Alarm event created", {
        tbmCode,
        parameterCode,
        severity,
        value
    })
}
