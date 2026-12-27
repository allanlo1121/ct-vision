
import { ParameterCode } from "@workspace/tbm-core/parameter"


export type ParameterAnomalyResult = {
    parameterCode: ParameterCode
    status: "normal" | "suspicious" | "insufficient_data"    
    currentValue: number
    referenceValue: number | null
    deviation: number | null
    anomaly_rule_id: number
    sampleCount: number
}