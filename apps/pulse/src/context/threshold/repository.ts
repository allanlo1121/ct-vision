// Repository for fetching threshold rules by TBM codes

import { supabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"

import type { TbmThresholdRuleListItem } from "@workspace/tbm/parameter"
import { tbmThresholdRuleListItemSchema, } from "@workspace/tbm/parameter"

export const thresholdRuleRepository = {

  async findByTbmCodes(
    tbmCodes: string[]
  ): Promise<TbmThresholdRuleListItem[]> {
    if (tbmCodes.length === 0) return []



    const { data, error } = await supabase
      .schema("tbm")
      .rpc("get_active_parameter_threshold_rules", {
        p_tbm_codes: tbmCodes,
      })

    assertNoError(error)

    return tbmThresholdRuleListItemSchema.array().parse(data ?? [])
  },
}
