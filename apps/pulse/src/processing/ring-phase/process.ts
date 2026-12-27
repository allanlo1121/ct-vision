import type { CreateRingPhaseRecordInput } from "@workspace/tbm-core/assignment"

import type { TbmAssignmentContext } from "@workspace/tbm-core/tbm"

import { ringPhaseRecordRepository } from "./repository"
import { pulseEventBus } from "../../notification/event-bus"
import { reportProcessingError } from "../processing-error"

import type { TbmParameterValues } from "../../types"

import { toNumber, toBoolean } from "../../utils"
import { resolvePhaseType } from "./utils"

import type { ProcessRingPhaseResult } from "./types"

export async function processRingPhase(
  assignment: TbmAssignmentContext,
  ringNo: number,
  values: TbmParameterValues,
  sampledAt: string
): Promise<ProcessRingPhaseResult> {
  const { tbm_code: tbmCode, id: assignmentId } = assignment

  // 1. 解析施工参数
  const chainage = toNumber(values?.s100100005)

  const excavationMode = toBoolean(values?.b000000001)

  const segmentErectionMode = toBoolean(values?.b000000002)

  const tbmPhaseType = resolvePhaseType(excavationMode, segmentErectionMode)

  // 2. 记录未知施工阶段异常
  // unknown 仍作为有效阶段写入数据库
  if (tbmPhaseType === "unknown") {
    await reportProcessingError({
      tbmCode,
      assignment,
      errorCode: "UNKNOWN_TBM_PHASE",
      errorMessage: `盾构机 ${tbmCode}，第 ${ringNo} 环，施工阶段未知`,
    })
  }

  // 3. 构建施工阶段记录
  const input: CreateRingPhaseRecordInput = {
    tbm_code: tbmCode,
    assignment_id: assignmentId,
    ring_no: ringNo,
    tbm_phase_type: tbmPhaseType,
    started_at: sampledAt,
    start_chainage: chainage,
    end_chainage: null,
    ended_at: null,
  }

  console.log("[Pulse][RingPhase] Input", input)

  // 4. 更新施工阶段记录
  const res = await ringPhaseRecordRepository.apply(input)

  // 5. 处理业务异常
  if (res.error) {
    await reportProcessingError({
      tbmCode,
      assignment,
      errorCode: res.error,
      errorMessage:
        `施工阶段处理异常: ${res.error}，` +
        `上一环: ${res.previousRing}，当前环: ${ringNo}`,
    })

    return {
      valid: false,
      phaseType: tbmPhaseType,
      chainage,
      errorCode: res.error,
    }
  }

  // 6. 没有新增记录
  // 说明环号和施工阶段均未发生变化
  if (!res.inserted) {
    return {
      valid: true,
      phaseType: tbmPhaseType,
      chainage,
    }
  }

  // 7. 环号变化优先
  if (res.ringChanged) {
    if (
      res.recordId === null ||
      res.previousRing === null ||
      res.previousPhase === null
    ) {
      throw new Error(`Invalid ring changed result: ${tbmCode}`)
    }

    pulseEventBus.publish({
      type: "ring.changed",
      assignment,
      recordId: res.recordId,
      tbmCode,
      previousRing: res.previousRing,
      currentRing: ringNo,
      occurredAt: sampledAt,
    })

    if(ringNo-res.previousRing !== 1) {
      await reportProcessingError({
        tbmCode,
        assignment,
        errorCode: "RING_NO_JUMP",
        errorMessage: `盾构机 ${tbmCode}，环号不连续: 上一环 ${res.previousRing}，当前环 ${ringNo}`,
      })
    }
  }

  // 8. 同一环内施工阶段变化
  else if (res.phaseChanged) {
    if (res.recordId === null || res.previousPhase === null) {
      throw new Error(`Invalid phase changed result: ${tbmCode}`)
    }

    pulseEventBus.publish({
      type: "phase.changed",
      assignment,
      recordId: res.recordId,
      tbmCode,
      ringNo,
      previousPhase: res.previousPhase,
      currentPhase: tbmPhaseType,
      occurredAt: sampledAt,
    })
  }

  // 9. 返回处理结果
  return {
    valid: true,
    phaseType: tbmPhaseType,
    chainage,
  }
}
