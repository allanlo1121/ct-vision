import { createClient } from "@workspace/supabase/server"

import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"
import { fetchAllPages } from "@workspace/supabase/utils"

import {
  type AssignmentParameterThresholdRepository,
  type CreateAssignmentParameterThresholdInput,
  type UpdateAssignmentParameterThresholdInput,
  type AssignmentParameterThreshold,
  type AssignmentParameterThresholdListItem,
  type ImportAssignmentParameterThresholdInput,
  type TbmThresholdRuleListItem,
  assignmentParameterThresholdSchema,
  assignmentParameterThresholdListItemSchema,
  tbmThresholdRuleListItemSchema
} from "@workspace/tbm-core/parameter"



import { ENTITY } from "./constants"


export const assignmentParameterThresholdRepository: AssignmentParameterThresholdRepository = {
  async findById(id: number): Promise<AssignmentParameterThreshold | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignment_parameter_thresholds")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? assignmentParameterThresholdSchema.parse(data) : null
  },

  async findByTbmParameterId(
    tbmParameterId: number
  ): Promise<AssignmentParameterThreshold[]> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignment_parameter_thresholds")
      .select("*")
      .eq("tbm_parameter_id", tbmParameterId)


    assertNoError(error)

    return data ? assignmentParameterThresholdSchema.array().parse(data) : []
  },
  async listBySubsystem(
    assignmentId: string,
    subsystemCode: string | null = null
  ): Promise<AssignmentParameterThresholdListItem[]> {
    const supabase = await createClient()

    let query = supabase
      .schema("tbm")
      .from("v_assignment_parameter_thresholds")
      .select("*")
      .eq("assignment_id", assignmentId)

    if (subsystemCode) {
      query = query.eq(
        "subsystem_code",
        subsystemCode
      )
    }

    const { data, error } = await query.order("id")

    assertNoError(error)

    return assignmentParameterThresholdListItemSchema.array().parse(data ?? [])
  },

  async findByTbmCodes(
    tbmCodes: string[]
  ): Promise<TbmThresholdRuleListItem[]> {
    if (tbmCodes.length === 0) return []

    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .rpc("get_active_parameter_threshold_rules", {
        p_tbm_codes: tbmCodes,
      })

    assertNoError(error)

    return tbmThresholdRuleListItemSchema.array().parse(data ?? [])
  },

  async findAll(): Promise<AssignmentParameterThreshold[]> {
    const supabase = await createClient()

    return fetchAllPages<AssignmentParameterThreshold>({
      fetchPage: async (from, to) => {
        const { data, error } = await supabase
          .schema("tbm")
          .from("assignment_parameter_thresholds")
          .select("*")
          .order("sort_order")
          .range(from, to)

        assertNoError(error)

        return assignmentParameterThresholdSchema.array().parse(data ?? [])
      },
    })
  },

  async create(input: CreateAssignmentParameterThresholdInput): Promise<void> {
    const supabase = await createClient()


    const { data, error } = await supabase
      .schema("tbm")
      .from("assignment_parameter_thresholds")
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
    input: UpdateAssignmentParameterThresholdInput
  ): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignment_parameter_thresholds")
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
  async import(
    assignmentId: string,
    rows: ImportAssignmentParameterThresholdInput[]
  ) {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .rpc("import_assignment_parameter_thresholds", {
        p_assignment_id: assignmentId,
        p_rows: rows,
      })

    if (error) {
      throw new Error(error.message)
    }

    return data
  },

  async delete(id: number): Promise<void> {
    const supabase = await createClient()

    const { error } = await supabase
      .schema("tbm")
      .from("assignment_parameter_thresholds")
      .delete()
      .eq("id", id)

    assertNoError(error)
  },
}

