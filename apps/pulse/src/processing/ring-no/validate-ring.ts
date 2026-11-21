import type { RingValidationResult } from "./types"


export function validateRingRange(
  ringNo: number | null,
  startRing: number | null,
  endRing: number | null
): RingValidationResult {
  if (ringNo == null) {
    return { valid: false, errorCode: "RING_NO_MISSING", ringNo: null }
  }

  if (
    (startRing != null && ringNo < startRing) ||
    (endRing != null && ringNo > endRing)
  ) {
    return {
      valid: false,
      errorCode: "RING_NO_OUT_OF_RANGE",
      ringNo: ringNo,
    }
  }

  return { valid: true, ringNo }
}
