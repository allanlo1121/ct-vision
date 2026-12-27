import { ParameterCode, ParameterBaseline } from "@workspace/tbm-core/parameter"

// export type ParameterAnomalyResult = {
//     parameterCode: ParameterCode
//     status: "normal" | "suspicious" | "insufficient_data"
//     currentValue: number
//     referenceValue: number | null
//     deviation: number | null
//     anomaly_rule_id: number
//     sampleCount: number
// }

export type ParameterSample = {
  value: number
  sampledAt: string
}

export type ParameterAnomalyState = {
  startedAt: string
  lastSampledAt: string

  baseline: ParameterBaseline

  initialValue: number
  currentValue: number

  minValue: number
  maxValue: number

  sampleCount: number
  recoveryCount: number

  status: "normal" | "suspicious" | "insufficient_data"
}
export type ParameterHistory = {
  samples: ParameterSample[]

  initializedAt: string | null

  lastSampledAt: string | null

  anomaly: ParameterAnomalyState | null
}

export type ParameterAnomalyResult = {
  parameterCode: string
  value: number

  status: "normal" | "suspicious" | "insufficient_data"

  baseline: ParameterBaseline | null

  deviation: number | null
  stepDelta: number | null

  // 异常时间信息
  startedAt: string | null
  durationSeconds: number | null

  isNew: boolean
  isRecovered: boolean
  isAccepted: boolean
}
