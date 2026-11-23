import { createClient } from "@workspace/supabase/server"

import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"
import { fetchAllPages } from "@workspace/supabase/utils"

import {
  assignmentParameterSchema,
  AssignmentParameterRepository,
  CreateAssignmentParameterInput,
  UpdateAssignmentParameterInput,
  ImportParameterBindingInput,
  AssignmentParameter,
} from "@workspace/tbm-core/parameter"




export const assignmentParameterRepository: AssignmentParameterRepository = {
  async findById(id: number): Promise<AssignmentParameter | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignment_parameters")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? assignmentParameterSchema.parse(data) : null
  },

  async findByAssignmentId(assignmentId: string): Promise<AssignmentParameter[]> {
    const supabase = await createClient()

    return fetchAllPages<AssignmentParameter>({
      fetchPage: async (from, to) => {
        const { data, error } = await supabase
          .schema("tbm")
          .from("assignment_parameters")
          .select("*")
          .eq("assignment_id", assignmentId)
          .order("id")
          .range(from, to)

        assertNoError(error)

        return data ?? []
      },
    })
  },



  async create(input: CreateAssignmentParameterInput): Promise<void> {
    const supabase = await createClient()
    console.log("Creating TBM Parameter with input:", input)

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignment_parameters")
      .insert(input)
      .select("*")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new AppError({
        message: "创建TBM参数失败：数据库未返回记录",
        code: "INTERNAL_ERROR",
      })
    }
  },
  async update(id: number, input: UpdateAssignmentParameterInput): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("assignment_parameters")
      .update(input)
      .eq("id", id)
      .select("*")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new AppError({
        message: "更新TBM参数失败：记录不存在或未返回数据",
        code: "INTERNAL_ERROR",
      })
    }
  },
  async delete(id: number): Promise<void> {
    const supabase = await createClient()

    const { error } = await supabase
      .schema("tbm")
      .from("assignment_parameters")
      .delete()
      .eq("id", id)

    assertNoError(error)
  }


}
