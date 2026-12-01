import type { TbmProcessingErrorCode } from "@workspace/tbm-core/processing-error"

export type ProcessRingResult =
  | {
      valid: true
      ringNo: number
    }
  | {
      valid: false
      ringNo: null
      errorCode: TbmProcessingErrorCode
    }

export type RingValidationResult =
  | {
      valid: true
      ringNo: number
    }
  | {
      valid: false
      errorCode: TbmProcessingErrorCode
      ringNo: number | null
    }
