
import { createClient } from "@workspace/supabase/server"
import type { AdminParameterThresholdRepository } from "./interface"
import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"


import {
  type ParameterThreshold,
  type CreateParameterThresholdInput,
  type UpdateParameterThresholdInput,
  type ThresholdWithParameter,
  parameterThresholdSchema,
  thresholdWithParameterSchema
} from "@workspace/tbm-core/parameter"

import { ENTITY } from "./constants"

export const parameterThresholdRepository: AdminParameterThresholdRepository = {
  async find(id: number): Promise<ParameterThreshold | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_threshold_defaults")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? parameterThresholdSchema.parse(data) : null
  },


  async create(input: CreateParameterThresholdInput): Promise<void> {
    const supabase = await createClient()


    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_threshold_defaults")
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
      .from("parameter_threshold_defaults")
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

  async delete(id: number): Promise<void> {
    const supabase = await createClient()

    const { error } = await supabase
      .schema("tbm")
      .from("parameter_threshold_defaults")
      .delete()
      .eq("id", id)

    assertNoError(error)
  },

  async listBySubsystem(
    subsystemCode: string | null = null
  ): Promise<ThresholdWithParameter[]> {
    const supabase = await createClient()

    let query = supabase
      .schema("tbm")
      .from("parameter_threshold_defaults")
      .select(`
      *,
      parameter:parameters!inner(*)
    `)

    if (subsystemCode) {
      query = query.eq("parameter.subsystem_code", subsystemCode)
    }

    const { data, error } = await query
      .order("sort_order", {
        referencedTable: "parameter",
        ascending: true,
      })

    assertNoError(error)

    return thresholdWithParameterSchema.array().parse(data ?? [])
  }

}

