
import type { TbmCode } from "@workspace/tbm-core"
import type { ParameterCode } from "@workspace/tbm-core/parameter"
import type { ParameterContext } from "../context/parameter/types"
import type { TbmNumericParameterValues, TbmParameterValues } from "../types"
import { parameterStateStore } from "../realtime/parameter-state"

export function shouldProcessAlarmParameter({
    tbmCode,
    parameter,
    value,
    ringNo,
    sampledAtMs,
    lastAcceptedValue,
    lastAcceptedRing,
    lastAcceptedAt,
    min_change_value,
    max_report_interval_ms
}: {
    tbmCode: TbmCode
    parameter: ParameterContext
    value: number
    ringNo: number | null
    sampledAt: string
    sampledAtMs: number

    lastAcceptedRing: number | null
    lastAcceptedAt: number
    lastAcceptedValue: number
    min_change_value: number
    max_report_interval_ms: number
}): { value: number } | null {




    const state = parameterStateStore.get(tbmCode, parameter.code)



    const shouldProcess =  |
        lastAcceptedRing !== ringNo ||
        sampledAtMs - lastAcceptedAt >= max_report_interval_ms ||
        (
            min_change_value === 0
                ? value !== lastAcceptedValue
                : Math.abs(value - lastAcceptedValue) >=
                min_change_value
        )

    if (!shouldProcess) return null

    parameterStateStore.set(tbmCode, parameter.code, {
        lastAcceptedValue: value,
        lastAcceptedAt: sampledAtMs,
        lastAcceptedRing: ringNo,
    })

    return { value }
}