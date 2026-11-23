
import { supabase } from "../db/supabase"
import { parameterControlRuleItemSchema } from "@workspace/tbm-core/parameter"

import { assertNoError } from "@workspace/supabase/errors"




export const parameterControlRepository = {

    async findEffectiveRules(assignmentId: string, ringNo: number) {
        const { data, error } = await supabase
            .schema("tbm")
            .rpc("get_effective_parameter_controls", {
                p_assignment_id: assignmentId,
                p_ring_no: ringNo
            })
        assertNoError(error)

        console.log("Effective rules data:", data)

        return parameterControlRuleItemSchema.array().parse(data ?? [])
    },

}