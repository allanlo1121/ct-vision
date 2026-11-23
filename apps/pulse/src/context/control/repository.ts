// tbm-Risk.repository.ts
import { supabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"

import type { TbmThresholdRuleList } from "@workspace/tbm-core/parameter"
import { tbmThresholdRuleListSchema, } from "@workspace/tbm-core/parameter"

export const parameterControlRuleRepository = {
  async findById(id: number) {
    const { data, error } = await supabase
      .schema("tbm")
      .from("tbm_parameter_threshold_rules")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data
  },
  async findByTbmCode(tbmCode: string) {
    const { data, error } = await supabase
      .schema("tbm")
      .from("v_parameter_threshold_rules")
      .select("*")
      .eq("tbm_code", tbmCode)

    assertNoError(error)

    return data
  },
  async findByTbmCodes(tbmCodes: string[]): Promise<TbmThresholdRuleList[]> {
    const { data, error } = await supabase
      .schema("tbm")
      .from("v_parameter_threshold_rules")
      .select("*")
      .in("tbm_code", tbmCodes)

    assertNoError(error)

    return tbmThresholdRuleListSchema.array().parse(data ?? [])
  },
}
