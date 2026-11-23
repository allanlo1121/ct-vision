import type { TbmCode } from "@workspace/tbm-core"

export interface AdpRingCompletedPayload {
  tbm_code: TbmCode
  assignment_id: string
  ring_no: number
  tunnel_name: string
  project_name: string
  ring_duration_seconds: number | null
}

export interface AdpParameterAlarmPayload {
  tbm_code: TbmCode
  assignment_id: string
  alarm_id: number
  parameter_code: string
  ring_no: number | null
}

export interface AdpParameterControlPayload {
  tbm_code: TbmCode
  assignment_id: string
  ring_no: number
}

export interface AdpConnectivityPayload {
  tbm_code: TbmCode
  assignment_id: string | null
  occurred_at: string
}


export interface AdpEventPayloadMap {
  "ring.completed": AdpRingCompletedPayload
  "parameter.alarm": AdpParameterAlarmPayload
  "parameter.control.exceeded": AdpParameterControlPayload
  "connectivity.offline": AdpConnectivityPayload
  "connectivity.restored": AdpConnectivityPayload
}

export type AdpEventType = keyof AdpEventPayloadMap

export type AdpEvent = {
  [K in AdpEventType]: {
    type: K
    payload: AdpEventPayloadMap[K]
  }
}[AdpEventType]
