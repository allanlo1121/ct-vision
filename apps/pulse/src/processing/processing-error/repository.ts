// tbm-Runtime.repository.ts
import { supabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"

import {
  type ProcessingErrorRepository,
  type CreateProcessingErrorInput,
  type ProcessingError,
  processingErrorSchema,
} from "@workspace/tbm/runtime"

export const processingErrorRepository: Pick<
  ProcessingErrorRepository,
  "create"
> = {
  async create(input: CreateProcessingErrorInput): Promise<ProcessingError> {
    console.log("Creating processing error with input:", input)
    const { data, error } = await supabase
      .schema("tbm")
      .from("processing_errors")
      .insert(input)
      .select("*")
      .maybeSingle()
    assertNoError(error)

    console.log("ApplyRingPhaseResult",data)

    return processingErrorSchema.parse(data)
  },
}
