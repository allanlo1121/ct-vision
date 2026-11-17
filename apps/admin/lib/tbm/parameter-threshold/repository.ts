
import { createClient } from "@workspace/supabase/server"
import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"
import { fetchAllPages } from "@workspace/supabase/utils"

import {
  type ParameterThreshold,
  type ParameterThresholdRepository,
  type CreateParameterThresholdInput,
  type UpdateParameterThresholdInput,
  type ParameterThresholdListItem,
  parameterThresholdSchema,
  parameterThresholdListItemSchema
} from "@workspace/tbm/parameter"

import { ENTITY } from "./constants"

export const parameterThresholdRepository: ParameterThresholdRepository = {
  async findById(id: number): Promise<ParameterThreshold | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_thresholds")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? parameterThresholdSchema.parse(data) : null
  },

  async findByParameterCode(
    parameterCode: string
  ): Promise<ParameterThreshold[]> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_thresholds")
      .select("*")
      .eq("parameter_code", parameterCode)

    assertNoError(error)

    return parameterThresholdSchema.array().parse(data ?? [])
  },


  async listBySubsystem(
    subsystemCode: string | null = null
  ): Promise<ParameterThresholdListItem[]> {
    const supabase = await createClient()

    let query = supabase
      .schema("tbm")
      .from("v_parameter_thresholds")
      .select("*")

    if (subsystemCode) {
      query = query.eq("subsystem_code", subsystemCode)
    }

    const { data, error } = await query
      .order("sort_order", { ascending: true })

    assertNoError(error)

    return parameterThresholdListItemSchema.array().parse(data ?? [])
  },

  async create(input: CreateParameterThresholdInput): Promise<void> {
    const supabase = await createClient()


    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_thresholds")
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
    input: UpdateParameterThresholdInput
  ): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_thresholds")
      .update(input)
      .eq("id", id)
      .select("*")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new AppError({
        message: `更新${ENTITY.label}失败：记录不存在或未返回数据`,
        code: "INTERNAL_ERROR",
      })
    }
  },
  async upsertMany(inputs): Promise<void> {
    if (inputs.length === 0) return
    const supabase = await createClient()
    const { error } = await supabase
      .schema("tbm")
      .from("parameter_thresholds")
      .upsert(inputs, {
        onConflict: "parameter_code,severity",
      })

    assertNoError(error)
  },

  async delete(id: number): Promise<void> {
    const supabase = await createClient()

    const { error } = await supabase
      .schema("tbm")
      .from("parameter_thresholds")
      .delete()
      .eq("id", id)

    assertNoError(error)
  },
}

