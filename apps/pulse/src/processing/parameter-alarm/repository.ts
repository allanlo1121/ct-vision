// tbm-Runtime.repository.ts
import { supabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"

import {
  parameterAlarmSchema,
  type CreateParameterAlarmInput,
  type ParameterAlarmRepository,
  type ParameterAlarm,

} from "@workspace/tbm-core/parameter"

export const parameterAlarmRepository: Pick<
  ParameterAlarmRepository,
  "create"
> = {
  async create(
    input: CreateParameterAlarmInput
  ): Promise<ParameterAlarm | null> {

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_alarms")
      .insert(input)
      .select("*")
      .maybeSingle()

    assertNoError(error)

    return parameterAlarmSchema.parse(data) ?? null

  },
}
