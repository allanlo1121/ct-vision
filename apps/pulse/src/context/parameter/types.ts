
import type {
    ThresholdRulesBySeverity,
    SubsystemCode,
    ParameterCode,
    AnomalyRuleItem
} from "@workspace/tbm-core/parameter"
import { ParameterDataType } from "@workspace/tbm-core/parameter"
import type { NotificationPolicyBase } from "@workspace/tbm-core/parameter"


export type ParameterContext = {
    code: ParameterCode
    name: string
    subsystem_code: SubsystemCode
    unit: string | null
    data_type: ParameterDataType
    digits: number | null
    value_min: number | null
    value_max: number | null
    min_change_value: number
    max_report_interval_ms: number

    alarm?: {
        rules: ThresholdRulesBySeverity
    }
    // 异常检测规则
    anomaly?: {
        rules: AnomalyRuleItem[]
    }
    // 报警通知策略
    notification?: NotificationPolicyBase
}
