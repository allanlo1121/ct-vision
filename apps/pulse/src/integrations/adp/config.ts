

import type { AdpEventType } from "./types"

export interface AdpTriggerConfig {
  webhook: string | undefined
  token: string | undefined
}

export const adpTriggerConfigs: Partial<
  Record<AdpEventType, AdpTriggerConfig>
> = {
  "ring.completed": {
    webhook: process.env.ADP_RING_COMPLETED_WEBHOOK,
    token: process.env.ADP_RING_COMPLETED_TOKEN,
  },

  "parameter.alarm": {
    webhook: process.env.ADP_PARAMETER_ALARM_WEBHOOK,
    token: process.env.ADP_PARAMETER_ALARM_TOKEN,
  },

  "parameter.control.exceeded": {
    webhook: process.env.ADP_PARAMETER_CONTROL_WEBHOOK,
    token: process.env.ADP_PARAMETER_CONTROL_TOKEN,
  },
}