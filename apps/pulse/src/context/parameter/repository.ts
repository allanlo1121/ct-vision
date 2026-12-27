// Repository for fetching threshold rules by TBM codes
import { supabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import type {
  ParameterRepository,
  NotificationPolicyRepository,
} from "./interface"
import type { TbmCode } from "@workspace/tbm-core"
import type {
  TbmParameterWithBase,
  NotificationPolicyBase,
  AnomalyRuleBindingWithRule,
} from "@workspace/tbm-core/parameter"
import {
  tbmParameterWithBaseSchema,
  anomalyRuleBindingWithRuleSchema,
} from "@workspace/tbm-core/parameter"

import type { TbmThresholdRuleItem } from "@workspace/tbm-core/parameter"
import {
  tbmThresholdRuleItemSchema,
  notificationPolicyBaseSchema,
  type ParameterCode,
} from "@workspace/tbm-core/parameter"

export const thresholdRuleRepository = {
  async findByTbmCodes(tbmCodes: TbmCode[]): Promise<TbmThresholdRuleItem[]> {
    if (tbmCodes.length === 0) return []

    const { data, error } = await supabase
      .schema("tbm")
      .from("v_active_parameter_threshold_rules")
      .select("*")
      .in("tbm_code", tbmCodes)

    assertNoError(error)

    return tbmThresholdRuleItemSchema.array().parse(data ?? [])
  },
}

export const parameterRepository: ParameterRepository = {
  async listProcessingEnabled(
    tbmCodes: TbmCode[]
  ): Promise<TbmParameterWithBase[]> {
    console.log(
      "Fetching processing enabled parameters for TBM codes:",
      tbmCodes
    )
    if (tbmCodes.length === 0) return []

    const { data, error } = await supabase
      .schema("tbm")
      .from("tbm_parameters")
      .select(
        `
      tbm_code,
      parameter_code,
      custom_name,
      custom_unit,
      value_max,
      value_min,
      parameter:parameters!inner(
        code,
        name,
        subsystem_code,
        unit,
        data_type,
        digits,
        min_change_value,
        max_report_interval_ms,
        sort_order
      )
    `
      )
      .in("tbm_code", tbmCodes)
      .eq("parameter.is_alarm_enabled", true)
      .eq("parameter.is_disabled", false)

    assertNoError(error)

    return tbmParameterWithBaseSchema.array().parse(data ?? [])
  },
}

export const notificationPolicyRepository = {
  async findApplicable(
    tbmCodes: TbmCode[],
    parameterCodes: ParameterCode[]
  ): Promise<NotificationPolicyBase[]> {
    if (tbmCodes.length === 0 || parameterCodes.length === 0) {
      return []
    }

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_notification_policies")
      .select("*")
      .in("parameter_code", parameterCodes)
      .or(`tbm_code.is.null,tbm_code.in.(${tbmCodes.join(",")})`)
      .eq("is_disabled", false)

    assertNoError(error)

    return notificationPolicyBaseSchema.array().parse(data ?? [])
  },
}

export const anomalyRuleRepository = {
  async findByParameterCodes(
    parameterCodes: ParameterCode[]
  ): Promise<AnomalyRuleBindingWithRule[]> {
    if (parameterCodes.length === 0) return []

    const { data, error } = await supabase
      .schema("tbm")
      .from("parameter_anomaly_rule_bindings")
      .select(
        `
      anomaly_rule_id,
      parameter_code,
      sort_order,
      id,
      is_enabled,
      rule:parameter_anomaly_rules!inner (
        id,
        name,
        rule_type,
        window_ms,
        min_samples,
        config,
        is_enabled,
        remark
      )
    `
      )
      .in("parameter_code", parameterCodes)
      .eq("is_enabled", true)
      .eq("rule.is_enabled", true)
      .order("parameter_code")
      .order("sort_order", { ascending: true })

    assertNoError(error)

    return anomalyRuleBindingWithRuleSchema.array().parse(data ?? [])
  },
}
