import type { ThresholdRule, Severity } from "@workspace/tbm-core/parameter"
import { ParameterAnomalyResult } from "../guidance-alarm/anomaly"


export type ParameterAlarmRule = ThresholdRule & {
  severity: Severity
}

export type EvaluateParameterAlarmInput = {
  parameterCode: string
  value: number
  rules: ParameterAlarmRule[]
}

export type ParameterAlarmResult = {
  parameterCode: string
  value: number
  isExceeded: boolean
  severity: Severity | null
  matchedRules: ParameterAlarmRule[]
}


export type ParameterBaseline = {
  median: number
  min: number
  max: number
  mad: number
  sampleCount: number
  lastValue: number
}

export type EvaluateParameterResult = {
  parameterCode: string
  value: number

  // 阈值计算结果
  severity: Severity | null
  matchedRules: ParameterAlarmRule[]

  // 异常计算结果
  dataQuality: ParameterDataQuality
  anomalyResults: ParameterAnomalyResult[]
}

