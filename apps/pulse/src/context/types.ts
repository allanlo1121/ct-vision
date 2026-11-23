import { TbmAssignmentContext } from "@workspace/tbm-core/tbm"

import type { ParameterContext } from "./parameter/types"
import type { ParameterCode } from "@workspace/tbm-core/parameter"


export type TbmRealtimeContext = {
  assignment: TbmAssignmentContext
  parameters: Record<ParameterCode, ParameterContext>

}
