import { supabase } from "../db/supabase"
import { tbmAssignmentAgentSchema } from "../schemas/assignment"
import { assertNoError } from "@workspace/supabase/errors"
import { resolveTbmCodes } from "../services/resolve-tbm-codes"

import { TbmCode } from "@workspace/tbm-core"


import { ringRepository } from "./ring.respository"

import {
  GetRingRecordsInput,
  ringRecordAgentSchema
} from "../schemas/ring"



export const ringService = {
  async findByDateRange(input: GetRingRecordsInput) {
    const {
      tbmCodes,
      startTime,
      endTime,
      includePhases = false,
    } = input

    const query = { tbmCodes, startTime, endTime }

    if (includePhases) {
      const records = await ringRepository.findPhaseRecords(query)

      return ringRecordAgentSchema.array().parse(records)
    }

    const records = await ringRepository.findRingRecords(query)

    return ringRecordAgentSchema.array().parse(
      records.map((record) => ({
        ...record,
        tbm_phase_type: null,
      }))
    )
  },
}