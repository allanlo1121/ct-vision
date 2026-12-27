import { TbmPhaseType } from "@workspace/tbm-core/assignment"
import { TbmAssignmentContext } from "@workspace/tbm-core/tbm"
import type { Severity, ThresholdRule } from "@workspace/tbm-core/parameter"
import { ParameterContext } from "../context/parameter/types"
import { TbmParameterValues } from "../types"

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
      type: "processing.error"
      assignment?: TbmAssignmentContext
      errorId: number
      tbmCode: string
      errorCode: string
      occurredAt: string
    }
  | {
      type: "guidance.suspicious"
      assignment: TbmAssignmentContext
      ringNo: number
      chainage: number | null
      tbmCode: string
      anomalyId: number
      parameterCode: string
      value: number
      values: TbmParameterValues
      referenceValue: number | null
      deviation: number | null
      stepDelta: number | null
      isObserving: boolean
      occurredAt: string
    }
  | {
      type: "guidance.alarm"
      assignment: TbmAssignmentContext

      tbmCode: string
      ringNo: number
      chainage: number | null
      occurredAt: string

      // 四个导向参数当前值
      values: Record<string, number | null>

      // 最高报警等级对应的参数
      parameter: ParameterContext
      parameterCode: string
      alarmId: number
      value: number
      rule: ThresholdRule
      severity: Severity

      // 是否处于观察期
      isObserving: boolean
    }
