import { supabase } from "../../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"

import type { CreateParameterAnomalyInput } from "@workspace/tbm-core/parameter"

export const parameterAnomalyRepository = {
  async create(input: CreateParameterAnomalyInput): Promise<{ id: number }> {
    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomalies")
      .insert(input)
      .select("id")
      .maybeSingle()

    assertNoError(error)

    return data!
  },
}
