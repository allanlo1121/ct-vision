import { createClient } from "@workspace/supabase/server"
import type { AdminAnomalyRuleRepository } from "./interface"
import { assertNoError } from "@workspace/supabase/errors"
import { AppError } from "@workspace/errors"

import {
  type AnomalyRule,
  type CreateAnomalyRuleInput,
  type UpdateAnomalyRuleInput,
  anomalyRuleSchema,
} from "@workspace/tbm-core/parameter"

import { ENTITY } from "./constants"

export const anomalyRuleRepository: AdminAnomalyRuleRepository = {
  async find(id: number): Promise<AnomalyRule | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rules")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? anomalyRuleSchema.parse(data) : null
  },

  async create(input: CreateAnomalyRuleInput): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rules")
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
  async update(id: number, input: UpdateAnomalyRuleInput): Promise<void> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rules")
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
      .from("parameter_anomaly_rules")
      .delete()
      .eq("id", id)

    assertNoError(error)
  },

  async findAll(): Promise<AnomalyRule[]> {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rules")
      .select("*")

    assertNoError(error)

    return anomalyRuleSchema.array().parse(data ?? [])
  },
}
