import { createClient } from "@workspace/supabase/server"

import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"
import { fetchAllPages } from "@workspace/supabase/utils"


import { ENTITY } from "./constants"


import {
  type ParameterControlRule,
  type CreateParameterControlRuleInput,
  type UpdateParameterControlRuleInput,
  parameterControlRuleSchema,
  type ParameterControlRuleRepository,


} from "@workspace/tbm-core/parameter"



export const parameterControlRuleRepository: ParameterControlRuleRepository = {
  async findById(id: number): Promise<ParameterControlRule | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_control_rules")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? parameterControlRuleSchema.parse(data) : null
  },

  async findByAssignmentId(
    assignmentId: string
  ): Promise<ParameterControlRule | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_control_rules")
      .select("*")
      .eq("assignment_id", assignmentId)
      .maybeSingle()

    assertNoError(error)

    return data ? parameterControlRuleSchema.parse(data) : null
  },

  async findAll(): Promise<ParameterControlRule[]> {
    const supabase = await createClient()

    return fetchAllPages<ParameterControlRule>({
      fetchPage: async (from, to) => {
        const { data, error } = await supabase
          .schema("tbm")
          .from("parameter_control_rules")
          .select("*")
          .order("sort_order")
          .range(from, to)

        assertNoError(error)

        return parameterControlRuleSchema.array().parse(data ?? [])
      },
    })
  },

  async create(input: CreateParameterControlRuleInput): Promise<void> {
    const supabase = await createClient()


    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_control_rules")
      .insert(input)
      .select("*")
      .maybeSingle()


    assertNoError(error)

    if (!data) {
      throw new AppError({
        message: `创建${ENTITY.label}失败：数据库未返回记录`,
        code: "INTERNAL_ERROR",
      })
    }
  },
  async update(
    id: number,
    input: UpdateParameterControlRuleInput
  ): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_control_rules")
      .update(input)
      .eq("id", id)
      .select("*")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new AppError({
        message: `更新${ENTITY.label}失败：数据库未返回记录`,
        code: "INTERNAL_ERROR",
      })
    }
  },
  // async upsertMany(inputs): Promise<void> {
  //   if (inputs.length === 0) return
  //   const supabase = await createClient()
  //   const { error } = await supabase
  //     .schema("tbm")
  //     .from("parameter_control_rules")
  //     .upsert(inputs, {
  //       onConflict: "tbm_parameter_id,severity_code",
  //     })

  //   assertNoError(error)
  // },

  async delete(id: number): Promise<void> {
    const supabase = await createClient()

    const { error } = await supabase
      .schema("tbm")
      .from("parameter_control_rules")
      .delete()
      .eq("id", id)

    assertNoError(error)
  },
}

