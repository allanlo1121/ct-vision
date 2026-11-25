// tbm-assignment.repository.ts

import { createClient } from "@workspace/supabase/server"
import { assertNoError } from "@workspace/supabase/errors"

import { TbmAssignmentContext, tbmAssignmentContextSchema } from "@workspace/tbm-core/assignment"
import { TbmAssignmentRepository } from "./interface"

export const tbmAssignmentRepository: TbmAssignmentRepository = {

  async listCurrent(): Promise<TbmAssignmentContext[]> {
    const supabase = await createClient()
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
    const supabase = await createClient()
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
  async listCurrentByTunnelIds(tunnelIds: string[]): Promise<TbmAssignmentContext[]> {
    if (tunnelIds.length === 0) return []

    const supabase = await createClient()
    const { data, error } = await supabase
      .schema("tbm")
      .from("v_assignment_context")
      .select("*")
      .in("tunnel_id", tunnelIds)
      .is("end_date", null)
      .overrideTypes<TbmAssignmentContext[]>()

    assertNoError(error)

    return tbmAssignmentContextSchema.array().parse(data ?? [])
  },
}
