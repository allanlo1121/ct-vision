import type { NotificationProvider } from "../types"
import { NotificationProviderError } from "../types"

import { sendWecomMessage } from "./client"
import { wecomTextcardPayloadSchema } from "./schemas"

export const wecomTextcardProvider: NotificationProvider = {
  async send({ recipients, payload }) {
    const result =
      wecomTextcardPayloadSchema.safeParse(payload)

    if (!result.success) {
      throw new NotificationProviderError(
        "wecom",
        "INVALID_PAYLOAD",
        result.error.message,
        false
      )
    }

    return sendWecomMessage({
      messageType: "textcard",
      recipients,
      payload: result.data,
    })
  },
}