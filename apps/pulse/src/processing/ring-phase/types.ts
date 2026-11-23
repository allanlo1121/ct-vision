

import { TbmPhaseType } from "@workspace/tbm-core/assignment"
import type { ProcessingErrorCode } from "../processing-error/types"

export type ProcessRingPhaseResult =
  | {
    valid: true
    phaseType: TbmPhaseType
    chainage: number | null
  }
  | {
    valid: false
    phaseType: TbmPhaseType
    chainage: number | null
    errorCode: ProcessingErrorCode
  }


