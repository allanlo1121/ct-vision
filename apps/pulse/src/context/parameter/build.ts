
import type { TbmCode } from "@workspace/tbm"

import type {
  Severity,
  ParameterCode,
  TbmParameterWithBase,
  TbmThresholdRuleListItem,
  ThresholdRulesByTbm,
  NotificationPolicyBase,
  AnomalyRuleBindingItem,
  AnomalyRuleItem,
  ThresholdRulesByParameter
} from "@workspace/tbm/parameter"

import type { ParameterContext } from "./types"



export function buildParameterContexts(
  tbmCodes: TbmCode[],
  parameterRows: TbmParameterWithBase[],
  thresholdRows: TbmThresholdRuleListItem[],
  anomalyRuleRows: AnomalyRuleBindingItem[],
  notificationPolicies: NotificationPolicyBase[]
): Map<TbmCode, Record<ParameterCode, ParameterContext>> {

  const result = new Map<
    TbmCode,
    Record<ParameterCode, ParameterContext>
  >()

  // 1. 初始化每台 TBM
  for (const tbmCode of tbmCodes) {
    result.set(tbmCode, {})
  }

  // 2. 报警阈值规则（按 TBM + 参数）
  const rulesByTbm: ThresholdRulesByTbm =
    buildMultiTbmThresholdRules(thresholdRows)

  // 3. 异常检测规则（按参数）
  const anomalyRulesByParameter =
    buildAnomalyRulesByParameter(anomalyRuleRows)

  // 4. 通知策略索引
  const globalPolicies = new Map<
    ParameterCode,
    NotificationPolicyBase
  >()

  const tbmPolicies = new Map<
    TbmCode,
    Map<ParameterCode, NotificationPolicyBase>
  >()

  for (const policy of notificationPolicies) {
    if (policy.tbm_code === null) {
      globalPolicies.set(
        policy.parameter_code,
        policy
      )
      continue
    }

    let policies = tbmPolicies.get(policy.tbm_code)

    if (!policies) {
      policies = new Map()
      tbmPolicies.set(policy.tbm_code, policies)
    }

    policies.set(
      policy.parameter_code,
      policy
    )
  }

  // 5. 组装每台 TBM 的参数 Context
  for (const row of parameterRows) {
    const configs = result.get(row.tbm_code)
    if (!configs) continue

    const code = row.parameter_code

    // 报警阈值
    const rules =
      rulesByTbm[row.tbm_code]?.[code]

    // 异常检测规则
    const anomalyRules =
      anomalyRulesByParameter[code]

    // 通知策略：TBM 专属优先，其次全局
    const notification =
      tbmPolicies.get(row.tbm_code)?.get(code) ??
      globalPolicies.get(code)

    configs[code] = {
      code,
      name: row.custom_name || row.parameter.name,
      subsystem_code: row.parameter.subsystem_code,
      unit: row.parameter.unit,
      data_type: row.parameter.data_type,
      digits: row.parameter.digits,

      value_max: row.value_max ?? null,
      value_min: row.value_min ?? null,

      min_change_value: Number(
        row.parameter.min_change_value ?? 0
      ),

      max_report_interval_ms:
        row.parameter.max_report_interval_ms ?? 0,

      // 报警阈值
      alarm: rules
        ? { rules }
        : undefined,

      // 异常检测
      anomaly: anomalyRules?.length
        ? { rules: anomalyRules }
        : undefined,

      // 通知策略
      notification,
    }
  }

  return result
}




export type AnomalyRulesByParameter = Record<
  ParameterCode,
  AnomalyRuleItem[]
>

export function buildAnomalyRulesByParameter(
  rows: AnomalyRuleBindingItem[]
): AnomalyRulesByParameter {
  const result: AnomalyRulesByParameter = {}

  // 按执行顺序排序，不修改原数组
  const sortedRows = [...rows].sort(
    (a, b) => a.sort_order - b.sort_order
  )

  for (const row of sortedRows) {
    const parameterCode = row.parameter_code

    result[parameterCode] ??= []
    result[parameterCode].push(row.rule)
  }

  return result
}


export function buildTbmThresholdRules(
  rows: TbmThresholdRuleListItem[]
): ThresholdRulesByParameter {
  const result: ThresholdRulesByParameter = {}

  for (const row of rows) {
    const parameterCode = row.parameter_code
    const severity = row.severity as Severity

    result[parameterCode] ??= {}
    result[parameterCode][severity] ??= []

    result[parameterCode][severity].push({
      start_ring: row.start_ring,
      end_ring: row.end_ring,
      severity: row.severity,
      threshold_type: row.threshold_type,
      reference_value: row.reference_value,
      threshold_value: row.threshold_value,

    })
  }

  return result
}

export type MultiTbmThresholdRules = ThresholdRulesByTbm

/**
 * 将多台 TBM 的数据库规则转换为缓存结构
 */
export function buildMultiTbmThresholdRules(
  rows: TbmThresholdRuleListItem[]
): MultiTbmThresholdRules {
  const result: MultiTbmThresholdRules = {}

  for (const row of rows) {
    const tbmCode = row.tbm_code
    const parameterCode = row.parameter_code
    const severity = row.severity as Severity

    result[tbmCode] ??= {}
    result[tbmCode][parameterCode] ??= {}
    result[tbmCode][parameterCode][severity] ??= []

    result[tbmCode][parameterCode][severity].push({
      start_ring: row.start_ring,
      end_ring: row.end_ring,
      severity: row.severity,
      threshold_type: row.threshold_type,
      reference_value: row.reference_value,
      threshold_value: row.threshold_value,
    })
  }

  return result
}