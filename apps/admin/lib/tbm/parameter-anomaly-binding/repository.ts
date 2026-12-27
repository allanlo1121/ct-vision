import { createClient } from "@workspace/supabase/server"
import type { AdminAnomalyRuleBindingRepository } from "./interface"
import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"

import {
  type AnomalyRuleBindingWithRule,
  type AnomalyRuleBinding,
  type CreateAnomalyRuleBindingInput,
  type UpdateAnomalyRuleBindingInput,
  anomalyRuleBindingSchema,
  anomalyRuleBindingWithRuleSchema,
} from "@workspace/tbm-core/parameter"

import { ENTITY } from "./constants"

export const anomalyRuleBindingRepository: AdminAnomalyRuleBindingRepository = {
  async find(id: number): Promise<AnomalyRuleBinding | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rule_bindings")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? anomalyRuleBindingSchema.parse(data) : null
  },

  async create(input: CreateAnomalyRuleBindingInput): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rule_bindings")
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
  async update(id: number, input: UpdateAnomalyRuleBindingInput): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rule_bindings")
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
      .from("parameter_anomaly_rule_bindings")
      .delete()
      .eq("id", id)

    assertNoError(error)
  },

  async findAll(): Promise<AnomalyRuleBindingWithRule[]> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rule_bindings")
      .select("*, rule:anomaly_rule_id(*)")

    assertNoError(error)

    return anomalyRuleBindingWithRuleSchema.array().parse(data ?? [])
  },
}
