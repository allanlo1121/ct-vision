
import {
  CreateRingPhaseRecordInput
} from "@workspace/tbm-core/assignment"

import { ringPhaseRecordRepository } from "./repository"
import { pulseEventBus } from "../../notification/event-bus"
import { ProcessingErrorCode, reportProcessingError } from "../processing-error"
import { TbmAssignmentContext } from "@workspace/tbm-core/tbm"
import { TbmParameterValues } from "../../types"
import { toNumber, toBoolean } from "../../utils"
import { resolvePhaseType } from "./utils"
import { ProcessRingPhaseResult } from "./types"
// import type { AdpEvent } from "../../integrations/adp/types"
// import { triggerAdpEvent } from "../../integrations/adp/trigger"

export async function processRingPhase(
  assignment: TbmAssignmentContext,
  ringNo: number,
  values: TbmParameterValues,
  sampledAt: string
): Promise<ProcessRingPhaseResult> {

  const chainage = toNumber(values?.s100100005)
  const excavationMode = toBoolean(values?.b000000001)
  const segmentErectionMode = toBoolean(values?.b000000002)

  const tbmPhaseType = resolvePhaseType(excavationMode, segmentErectionMode)


  if (tbmPhaseType === "unknown") {
    await reportProcessingError({
      tbmCode: assignment.tbm_code,
      assignment,
      errorCode: "UNKNOWN_TBM_PHASE" as ProcessingErrorCode,
      errorMessage:
        `未知盾构机: ${assignment.tbm_code}, 环号: ${ringNo}, 阶段类型未知`,
    })
  }



  // 1. 获取环数据
  const { tbm_code: tbmCode, id: assignmentId } = assignment
  const input: CreateRingPhaseRecordInput = {
    tbm_code: tbmCode,
    assignment_id: assignmentId,
    ring_no: ringNo,
    tbm_phase_type: tbmPhaseType,
    started_at: sampledAt,
    start_chainage: chainage!,
  }

  // 2. 调用存储过程处理环数据
  const res = await ringPhaseRecordRepository.apply(input)
  // console.log("processRingPhase result", tbmCode, res)




  if (res.error) {
    await reportProcessingError({
      tbmCode: assignment.tbm_code,
      assignment,
      errorCode: "RING_NO_ROLLBACK" as ProcessingErrorCode,
      errorMessage:
        `环号回退: ${res.previousRing} → ${ringNo}`,
    })

    return {
      valid: false,
      phaseType: tbmPhaseType,
      chainage: chainage!,
      errorCode: "RING_NO_ROLLBACK" as ProcessingErrorCode
    }
  }

  if (!res.inserted || !res.recordId) return {
    valid: true,
    phaseType: tbmPhaseType,
    chainage: chainage!
  }

  // 首次初始化，不产生变化事件
  if (
    res.previousRing === null ||
    res.previousPhase === null
  ) {
    return {
      valid: true,
      phaseType: tbmPhaseType,
      chainage: chainage!
    }
  }

  // 环号变化
  if (res.ringChanged) {
    pulseEventBus.publish({
      type: "ring.changed",
      assignment: assignment,
      recordId: res.recordId,
      tbmCode: input.tbm_code,
      previousRing: res.previousRing,
      currentRing: input.ring_no,
      occurredAt: input.started_at,
    })
    // await triggerAdpEvent({
    //   type: "ring.completed",
    //   payload: {
    //     tbm_code: tbmCode,
    //     assignment_id: assignmentId,
    //     tunnel_name: assignment.tunnel.full_name,
    //     project_name: assignment.project.name,
    //     ring_no: res.previousRing,
    //     ring_duration_seconds: res.ringDurationSeconds
    //   },
    // })
  }

  // 阶段变化
  if (res.previousPhase !== input.tbm_phase_type) {
    pulseEventBus.publish({
      type: "phase.changed",
      assignment: assignment,
      recordId: res.recordId,
      tbmCode: input.tbm_code,
      ringNo: input.ring_no,
      previousPhase: res.previousPhase,
      currentPhase: input.tbm_phase_type,
      occurredAt: input.started_at,
    })
  }

  if (ringNo - res.previousRing > 3) {
    await reportProcessingError({
      tbmCode: assignment.tbm_code,
      assignment,
      errorCode: "RING_NO_JUMP" as ProcessingErrorCode,
      errorMessage:
        `环号异常跳跃: ${res.previousRing} → ${ringNo}`,
    })
    return {
      valid: false,
      phaseType: tbmPhaseType,
      chainage: chainage!,
      errorCode: "RING_NO_JUMP" as ProcessingErrorCode
    }
  }
  return {
    valid: true,
    phaseType: tbmPhaseType,
    chainage: chainage!
  }
}
