
import type { AnomalyRuleItem } from "@workspace/tbm/parameter"
import type { TbmCode } from "@workspace/tbm/"
import type { ParameterAnomalyResult } from "./types"
import { realdataRepository } from "../../../ingestion/repositories/realdata.repository"
import { toFiniteNumber } from "../../../utils/math"
import { evaluateMeanDeviation } from "./mean-deviation"



export async function processParameterAnomalies(
  tbmCode: TbmCode,
  parameterCode: string,
  value: number,
  anomalyRules: AnomalyRuleItem[],
  sampledAt: string
): Promise<ParameterAnomalyResult[]> {
  const results: ParameterAnomalyResult[] = []

  const sampledAtMs = Date.parse(sampledAt)

  if (!Number.isFinite(sampledAtMs)) {
    throw new Error("Invalid sampledAt")
  }

  for (const rule of anomalyRules) {

    if (!rule) continue


    // 3. 根据 rule_type 执行异常检测
    switch (rule.rule_type) {
      case "mean_deviation": {

        const rows = await realdataRepository.findByTimeRange({
          tbmCode,
          parameterCodes: [parameterCode],
          startAt: new Date(sampledAtMs - rule.window_ms).toISOString(),
          endAt: sampledAt,
        })

        const historyValues: number[] = rows
          .map((row) => toFiniteNumber(row[parameterCode]))
          .filter((value): value is number => value !== null)

        const result = evaluateMeanDeviation(
          value,
          historyValues,
          rule
        )

        if (result) {
          results.push({
            status: result.status,
            parameterCode: parameterCode,
            ruleId: rule.id,
            currentValue: value,
            referenceValue: result.reference_value,
            deviation: result.deviation,
            sampleCount: historyValues.length,
          })
        }


        break
      }

      default:
        throw new Error(
          `Unsupported anomaly rule: ${rule.rule_type}`
        )
    }
  }
  return results
}