
import type { ProcessingErrorCode } from "../processing-error/types"

export type ProcessRingResult =
    | {
        valid: true
        ringNo: number
    }
    | {
        valid: false
        ringNo: null
        errorCode: ProcessingErrorCode
    }


export type RingValidationResult =
    | {
        valid: true
        ringNo: number
    }
    | {
        valid: false
        errorCode: ProcessingErrorCode
        ringNo: number | null
    }
