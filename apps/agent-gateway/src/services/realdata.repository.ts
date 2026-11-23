import { supabase } from "../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import type { ParameterCode } from "@workspace/tbm-core/parameter"
import { ringParameterRawStatsSchema } from "../schemas/realdata"

export type RealdataTableName = `shield_${string}`

export interface GetRingParameterStatsInput {
  assignmentId: string
  ringNo: number
  parameterCodes: ParameterCode[]
}



export const realdataRepository = {

  async getStatsByRing(input: GetRingParameterStatsInput) {
    if (input.parameterCodes.length === 0) return []

    const { data, error } = await supabase
      .schema("tbm")
      .rpc("get_ring_parameter_stats", {
        p_assignment_id: input.assignmentId,
        p_ring_no: input.ringNo,
        p_parameter_codes: input.parameterCodes,
      })

    assertNoError(error)

    return ringParameterRawStatsSchema.array().parse(data ?? [])
  },
}
