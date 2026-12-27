import { createClient } from "@workspace/supabase/server"
import type { SubsystemCode } from "@workspace/tbm-core/parameter"
import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"


import {
  type ParameterControlDefaultRule,
  type CreateParameterControlDefaultRuleInput,
  type UpdateParameterControlDefaultRuleInput,
  parameterControlDefaultRuleSchema,
  type ControlRuleWithParameter,
} from "@workspace/tbm-core/parameter"

import { ENTITY } from "./constants"
import { AdminParameterControlDefaultRuleRepository } from "./interface"
import { controlRuleWithParameterSchema } from "../../../../../packages/tbm-core/src/parameter/control-rule"

export const parameterControlDefaultRuleRepository: AdminParameterControlDefaultRuleRepository =
  {
    async find(id: number): Promise<ParameterControlDefaultRule | null> {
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

    async listBySubsystem(
      subsystemCode: SubsystemCode | null = null
    ): Promise<ControlRuleWithParameter[]> {
      const supabase = await createClient()

      let query = supabase.schema("tbm").from("parameter_control_default_rules")
        .select(`
      *,
      parameter:parameters!inner(*)
    `)

      if (subsystemCode) {
        query = query.eq("parameter.subsystem_code", subsystemCode)
      }

      const { data, error } = await query.order("sort_order", {
        referencedTable: "parameter",
        ascending: true,
      })

      assertNoError(error)

      return controlRuleWithParameterSchema.array().parse(data ?? [])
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
