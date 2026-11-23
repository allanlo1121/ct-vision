
import { ParameterCode } from "@workspace/tbm-core/parameter"


export type ParameterAnomalyResult = {
    parameterCode: ParameterCode
    status: "normal" | "suspicious" | "insufficient_data"
    ruleId: number | null
    currentValue: number
    referenceValue: number | null
    deviation: number | null
    sampleCount: number
}