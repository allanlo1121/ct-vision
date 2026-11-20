import { TbmAssignmentContext } from "@workspace/tbm/tbm"

import type { ParameterContext } from "./parameter/types"
import type { ParameterCode } from "@workspace/tbm/parameter"


export type TbmRealtimeContext = {
  assignment: TbmAssignmentContext
  parameters: Record<ParameterCode, ParameterContext>

}
