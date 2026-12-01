import type { TbmParameterValues } from "../../types"
import { toNumber } from "../../utils"
import { validateRingRange } from "./validate-ring"
import { reportProcessingError } from "../processing-error"
import type { ProcessRingResult } from "./types"
import { TbmAssignmentContext } from "@workspace/tbm-core/assignment"
import { pulseEventBus } from "../../notification/event-bus"

export async function processRing(
  assignment: TbmAssignmentContext,
  values: TbmParameterValues
): Promise<ProcessRingResult> {
  // 1. 获取环号
  const ringNo = toNumber(values.s100100008)

  // 2. 校验环号
  const result = validateRingRange(
    ringNo,
    assignment.tunnel.start_ring,
    assignment.tunnel.end_ring
  )

  if (!result.valid) {
    // 3. 记录错误并发布 processing.error
   const res = await reportProcessingError({
      tbmCode: assignment.tbm_code,
      assignment,
      errorCode: result.errorCode,
      errorMessage: `环号无效: ${ringNo}, ${result.errorCode}`,
      occurredAt: new Date().toISOString(),
    })


    return {
      valid: false,
      ringNo: null,
      errorCode: result.errorCode,
    }
  }

  return {
    valid: true,
    ringNo: result.ringNo,
  }
}
