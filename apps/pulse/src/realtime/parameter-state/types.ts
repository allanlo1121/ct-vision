
import type { TbmCode } from "@workspace/tbm-core"
import type { ParameterCode } from "@workspace/tbm-core/parameter"


export type ParameterState = {
  // 上一次通过参数过滤的值
  lastAcceptedValue: number

  // 上一次通过参数过滤的时间
  lastAcceptedAt: number

  // 上一次通过参数过滤的环号
  lastAcceptedRing: number | null
}


export type ParameterAcceptInput = {
  tbmCode: TbmCode
  parameterCode: ParameterCode
  value: number
  ringNo: number | null
  sampledAtMs: number
  minChangeValue: number
  maxReportIntervalMs: number
}