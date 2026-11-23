import type { TbmCode } from "@workspace/tbm-core"
import type { ParameterCode } from "@workspace/tbm-core/parameter"
import type { ParameterState, ParameterAcceptInput } from "./types"




class ParameterStateStore {
    private states = new Map<string, ParameterState>()

    private key(
        tbmCode: TbmCode,
        parameterCode: ParameterCode
    ): string {
        return `${tbmCode}:${parameterCode}`
    }

    get(
        tbmCode: TbmCode,
        parameterCode: ParameterCode
    ): ParameterState | undefined {
        return this.states.get(this.key(tbmCode, parameterCode))
    }

    /**
     * 判断当前参数是否需要处理。
     * 满足条件时自动更新上次接受状态。
     */
    accept(input: ParameterAcceptInput): boolean {
        const { tbmCode, parameterCode, value, ringNo, sampledAtMs, minChangeValue, maxReportIntervalMs } = input
        const key = this.key(tbmCode, parameterCode)
        const state = this.states.get(key)

        // 首次采样，直接接受
        if (!state) {
            this.states.set(key, {
                lastAcceptedValue: value,
                lastAcceptedRing: ringNo,
                lastAcceptedAt: sampledAtMs,
            })

            return true
        }

        // 防止乱序数据覆盖最新状态
        if (sampledAtMs <= state.lastAcceptedAt) {
            return false
        }

        const ringChanged =
            state.lastAcceptedRing !== ringNo

        const intervalReached =
            sampledAtMs - state.lastAcceptedAt >=
            maxReportIntervalMs

        const valueChanged =
            minChangeValue === 0
                ? value !== state.lastAcceptedValue
                : Math.abs(value - state.lastAcceptedValue) >=
                minChangeValue

        const shouldAccept =
            ringChanged ||
            intervalReached ||
            valueChanged

        if (!shouldAccept) return false

        // 接受后更新状态
        this.states.set(key, {
            lastAcceptedValue: value,
            lastAcceptedRing: ringNo,
            lastAcceptedAt: sampledAtMs,
        })

        return true
    }
}



export const parameterStateStore = new ParameterStateStore()