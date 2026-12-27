// tbm-Runtime.repository.ts
import { supabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"

import {
  type ProcessingErrorRepository,
  type CreateProcessingErrorInput,
  type ProcessingError,
  processingErrorSchema,
} from "@workspace/tbm-core/assignment"

export const processingErrorRepository: Pick<
  ProcessingErrorRepository,
  "create"
> = {
  async create(
    input: CreateProcessingErrorInput
  ): Promise<ProcessingError | null> {
    const { data, error } = await supabase
      .schema("tbm")
      .from("processing_errors")
      .insert(input)
      .select("*")
      .maybeSingle()

    // 已存在相同的未关闭错误，不重复记录
    if (
      error?.code === "23505" &&
      error.message.includes("idx_processing_errors_open")
    ) {
      return null
    }

    assertNoError(error)

    return data ? processingErrorSchema.parse(data) : null
  },
}
