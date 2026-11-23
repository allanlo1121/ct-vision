import { supabase } from "../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import { tbmParameterListItemSchema } from "../schemas/parameter"
import type { ParameterCode } from "@workspace/tbm-core/parameter"
import type { TbmParameterListItem } from "../schemas/parameter"

export const parameterRepo = {
    async findByCodes(
        tbmCode: string,
        parameterCodes: ParameterCode[]
    ): Promise<TbmParameterListItem[]> {
        if (parameterCodes.length === 0) return []

        const { data, error } = await supabase
            .schema("tbm")
            .from("v_tbm_parameter_list")
            .select(`
                tbm_code,
                parameter_code,
                parameter_name,
                parameter_unit
            `)
            .eq("tbm_code", tbmCode)
            .in("parameter_code", parameterCodes)

        assertNoError(error)

        return tbmParameterListItemSchema.array().parse(data ?? [])
    },
}