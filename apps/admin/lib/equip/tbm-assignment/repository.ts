import { createClient } from "@workspace/supabase/server"
import type { TbmCode } from "@workspace/tbm-core"

import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"


import {
  type CreateTbmAssignmentInput,
  type UpdateTbmAssignmentInput,
  type TbmAssignment,
  type TbmAssignmentListItem,
  tbmAssignmentSchema,
  tbmAssignmentListItemSchema
} from "@workspace/tbm-core/assignment"

import { AdminTbmAssignmentRepository } from "./interface"
import { TbmAssignmentSidebarItem } from "./types"



export const tbmAssignmentRepository: AdminTbmAssignmentRepository = {
  async find(id: string): Promise<TbmAssignment | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignments")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? tbmAssignmentSchema.parse(data) : null
  },

  async create(input: CreateTbmAssignmentInput): Promise<void> {
    const supabase = await createClient()
    console.log("Creating Project with input:", input)

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignments")
      .insert(input)
      .select("*")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new AppError({
        message: "创建隧道管片数据失败：数据库未返回记录",
        code: "INTERNAL_ERROR",
      })
    }
  },
  async update(id: string, input: UpdateTbmAssignmentInput): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignments")
      .update(input)
      .eq("id", id)
      .select("*")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new AppError({
        message: "更新隧道管片数据失败：记录不存在或未返回数据",
        code: "INTERNAL_ERROR",
      })
    }
  },
  async delete(id: string): Promise<void> {
    const supabase = await createClient()

    const { error } = await supabase
      .schema("tbm")
      .from("assignments")
      .delete()
      .eq("id", id)

    assertNoError(error)
  },

  async listByTbmCode(tbmCode: TbmCode | null = null): Promise<TbmAssignmentListItem[]> {
    const supabase = await createClient()

    let query = supabase
      .schema("tbm")
      .from("v_tbm_assignment_list")
      .select("*")

    if (tbmCode) {
      query = query.eq("tbm_code", tbmCode)
    }

    const { data, error } = await query.order("start_date", { ascending: false })

    assertNoError(error)

    return tbmAssignmentListItemSchema.array().parse(data ?? [])
  },

}





export async function listTbmAssignmentSidebarItems(): Promise<TbmAssignmentSidebarItem[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .schema("tbm")
    .from("v_tbm_assignments_list")
    .select("id, tbm_code, tbm_name, tunnel_name")
    .order("created_at", { ascending: false })

  assertNoError(error)

  return data ?? []
}