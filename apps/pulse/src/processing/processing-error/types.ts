import { TbmCode } from "@workspace/shared"
import type { TbmAssignmentContext } from "@workspace/tbm-core/tbm"
import type { TbmProcessingErrorCode } from "@workspace/tbm-core/processing-error"

export interface ReportProcessingErrorInput {
  tbmCode: TbmCode
  assignment?: TbmAssignmentContext
  errorCode: TbmProcessingErrorCode
  errorMessage: string
  occurredAt?: string
}
