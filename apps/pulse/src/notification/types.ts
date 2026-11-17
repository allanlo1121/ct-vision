import { TbmPhaseType } from "@workspace/tbm/runtime"
import { TbmAssignmentContext } from "@workspace/tbm/tbm"
import type { ThresholdRule } from "@workspace/tbm/parameter"

export type PulseEvent =
    | {
        type: "alarm.detected"
        assignment: TbmAssignmentContext
        tbmCode: string
        alarmId: number
        parameterCode: string
        value:number
        rule: ThresholdRule
        severity: number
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
        ringNo: number
        error: string
        occurredAt: string
    }