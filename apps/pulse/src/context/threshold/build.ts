
import type { TbmThresholdRule, TbmThresholdRuleListItem, ThresholdRulesByParameter, ThresholdRulesByTbm, Severity, } from "@workspace/tbm/parameter"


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
