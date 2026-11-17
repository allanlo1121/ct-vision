import { CreateProcessingErrorInput, CreateRingPhaseRecordInput } from "@workspace/tbm/runtime"
import { TbmPhaseType } from "@workspace/tbm/runtime"
import { ringPhaseRecordRepository } from "./repository"
import { pulseEventBus } from "../../notification/event-bus"
import { processingErrorRepository } from "../processing-error"
import { TbmAssignmentContext } from "@workspace/tbm/tbm"

export async function processRingPhase(
  assignment: TbmAssignmentContext,
  ringNo: number,
  tbmPhaseType: TbmPhaseType,
  sampledAt: string,
  chainage: number | null
): Promise<void> {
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
  console.log("processRingPhase result", tbmCode, res)




  if (res.error) {
    const processingErrorInput: CreateProcessingErrorInput = {
      tbm_code: input.tbm_code,
      assignment_id: input.assignment_id,
      error_code: res.error,
      error_message:
        res.error === "ring_rollback"
          ? `环号回退：${res.previousRing} → ${input.ring_no}`
          : `阶段或环号处理异常：${res.error}`,
      occurred_at: input.started_at

    }
    const processingError = await processingErrorRepository.create(processingErrorInput)
    pulseEventBus.publish({
      type: "ring.error",
      assignment: assignment,
      errorId: processingError.id,
      tbmCode: input.tbm_code,
      ringNo: input.ring_no,
      error: res.error,
      occurredAt: input.started_at,
    })
    return
  }

  if (!res.inserted || !res.recordId) return

  // 首次初始化，不产生变化事件
  if (
    res.previousRing === null ||
    res.previousPhase === null
  ) {
    return
  }

  // 环号变化
  if (res.previousRing !== input.ring_no) {
    pulseEventBus.publish({
      type: "ring.changed",
      assignment: assignment,
      recordId: res.recordId,
      tbmCode: input.tbm_code,
      previousRing: res.previousRing,
      currentRing: input.ring_no,
      occurredAt: input.started_at,
    })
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
}
