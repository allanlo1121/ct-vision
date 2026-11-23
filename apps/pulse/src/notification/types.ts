import { TbmPhaseType } from "@workspace/tbm-core/assignment"
import { TbmAssignmentContext } from "@workspace/tbm-core/tbm"
import type { Severity, ThresholdRule } from "@workspace/tbm-core/parameter"
import { ParameterContext } from "../context/parameter/types"

export type PulseEvent =
    | {
        type: "alarm.detected"
        assignment: TbmAssignmentContext
        parameter: ParameterContext
        ringNo: number
        chainage: number | null
        tbmCode: string
        alarmId: number
        parameterCode: string
        value: number
        rule: ThresholdRule
        severity: Severity
        occurredAt: string
    }
    | {
        type: "alarm.suspicious"
        assignment: TbmAssignmentContext
        parameter: ParameterContext
        ringNo: number
        chainage: number | null
        tbmCode: string
        alarmId: number
        parameterCode: string
        value: number
        rule: ThresholdRule
        severity: Severity
        occurredAt: string
    }
    | {
        type: "ring.changed"
        assignment: TbmAssignmentContext
        recordId: number
        tbmCode: string
        previousRing: number
        currentRing: number
        occurredAt: string
    }
    | {
        type: "phase.changed"
        assignment: TbmAssignmentContext
        recordId: number
        tbmCode: string
        ringNo: number
        previousPhase: TbmPhaseType
        currentPhase: TbmPhaseType
        occurredAt: string
    }
    | {
        type: "ring.error"
        assignment: TbmAssignmentContext
        errorId: number
        tbmCode: string
        ringNo: number | null
        error: string
        occurredAt: string
    }
    | {
        type: "processing.error"
        assignment?: TbmAssignmentContext
        errorId: number
        tbmCode: string
        error: string
        occurredAt: string
    }