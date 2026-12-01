import type { NotificationProvider } from "../types"
import { NotificationProviderError } from "../types"

import { sendWecomMessage } from "./client"
import { wecomTextPayloadSchema } from "./schemas"

export const wecomTextProvider: NotificationProvider = {
  async send({ recipients, payload }) {
    const result = wecomTextPayloadSchema.safeParse(payload)

    console.log("Wecom text payload:", payload)

    if (!result.success) {
      throw new NotificationProviderError(
        "wecom",
        "INVALID_PAYLOAD",
        result.error.message,
        false
      )
    }

    return sendWecomMessage({
      messageType: "text",
      recipients,
      payload: result.data,
    })
  },
}