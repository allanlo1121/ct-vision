


export function evaluateParameter({
  parameterCode,
  value,
  rules,
  anomalyRules,
  baseline,
}: EvaluateParameterInput): EvaluateParameterResult {
  // 1. 阈值计算
  const alarmResult = evaluateParameterAlarm({
    parameterCode,
    value,
    rules,
  })

  // 2. 异常计算
  const anomalyResults = anomalyRules?.length
    ? evaluateParameterAnomalies({
        parameterCode,
        value,
        rules: anomalyRules,
        baseline,
      })
    : []

  // 3. 汇总数据质量
  const dataQuality: ParameterDataQuality =
    anomalyResults.some(
      (item) => item.status === "suspicious"
    )
      ? "suspicious"
      : anomalyResults.some(
          (item) => item.status === "insufficient_data"
        )
        ? "insufficient_data"
        : "normal"

  // 4. 返回计算结果
  return {
    parameterCode,
    value,
    severity: alarmResult.severity,
    matchedRules: alarmResult.matchedRules,
    dataQuality,
    anomalyResults,
  }
}