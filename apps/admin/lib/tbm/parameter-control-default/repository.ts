import { createClient } from "@workspace/supabase/server"

import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"
import { fetchAllPages } from "@workspace/supabase/utils"

import {
  type ParameterControlDefaultRuleRepository,
  type ParameterControlDefaultRule,
  type CreateParameterControlDefaultRuleInput,
  type UpdateParameterControlDefaultRuleInput,
  parameterControlDefaultRuleSchema,
  type ImportParameterControlDefaultRuleInput,
  type ParameterControlDefaultRuleListItem,
  parameterControlDefaultRuleListItemSchema
} from "@workspace/tbm-core/parameter"



import { ENTITY } from "./constants"


export const parameterControlDefaultRuleRepository: ParameterControlDefaultRuleRepository = {
  async findById(id: number): Promise<ParameterControlDefaultRule | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_control_default_rules")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? parameterControlDefaultRuleSchema.parse(data) : null
  },

  async findByParameterCode(
    parameterCode: string
  ): Promise<ParameterControlDefaultRule | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_control_default_rules")
      .select("*")
      .eq("parameter_code", parameterCode)
      .maybeSingle()

    assertNoError(error)

    return data ? parameterControlDefaultRuleSchema.parse(data) : null
  },

  async findAll(): Promise<ParameterControlDefaultRule[]> {
    const supabase = await createClient()

    return fetchAllPages<ParameterControlDefaultRule>({
      fetchPage: async (from, to) => {
        const { data, error } = await supabase
          .schema("tbm")
          .from("parameter_control_default_rules")
          .select("*")
          .order("sort_order")
          .range(from, to)

        assertNoError(error)

        return parameterControlDefaultRuleSchema.array().parse(data ?? [])
      },
    })
  },

  async listBySubsystem(
    subsystemCode: string | null = null
  ): Promise<ParameterControlDefaultRuleListItem[]> {
    const supabase = await createClient()

    let query = supabase
      .schema("tbm")
      .from("v_parameter_control_default_rules")
      .select("*")

    if (subsystemCode) {
      query = query.eq("subsystem_code", subsystemCode)
    }

    const { data, error } = await query
      .order("sort_order", { ascending: true })

    assertNoError(error)

    return parameterControlDefaultRuleListItemSchema.array().parse(data ?? [])
  },


  async create(input: CreateParameterControlDefaultRuleInput): Promise<void> {
    const supabase = await createClient()


    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_control_default_rules")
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
    input: UpdateParameterControlDefaultRuleInput
  ): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_control_default_rules")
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
  async insertMany(
    input: ImportParameterControlDefaultRuleInput
  ): Promise<void> {
    if (input.items.length === 0) return

    const supabase = await createClient()

    const { error } = await supabase
      .schema("tbm")
      .from("parameter_control_default_rules")
      .upsert(input.items, {
        onConflict: "parameter_code,aggregation,severity",
      })

    assertNoError(error)
  },

  async delete(id: number): Promise<void> {
    const supabase = await createClient()

    const { error } = await supabase
      .schema("tbm")
      .from("parameter_control_default_rules")
      .delete()
      .eq("id", id)

    assertNoError(error)
  },
}

