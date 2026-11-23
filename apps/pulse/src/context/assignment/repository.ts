// tbm-assignment.repository.ts

import { supabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import { TbmAssignmentContext, tbmAssignmentContextSchema } from "@workspace/tbm-core/assignment"
import { PulseAssignmentRepository } from "./interface"

export const tbmAssignmentRepository: PulseAssignmentRepository = {

  async listCurrent(): Promise<TbmAssignmentContext[]> {
    const { data, error } = await supabase
      .schema("tbm")
      .from("v_assignment_context")
      .select("*")
      .is("end_date", null)
      .overrideTypes<TbmAssignmentContext[]>()

    assertNoError(error)

    return tbmAssignmentContextSchema.array().parse(data ?? [])
  },
  async findCurrent(tbmCode: string): Promise<TbmAssignmentContext | null> {
    const { data, error } = await supabase
      .schema("tbm")
      .from("v_assignment_context")
      .select("*")
      .eq("tbm_code", tbmCode)
      .is("end_date", null)
      .maybeSingle()
      .overrideTypes<TbmAssignmentContext>()

    assertNoError(error)

    return tbmAssignmentContextSchema.nullable().parse(data)
  },
}
