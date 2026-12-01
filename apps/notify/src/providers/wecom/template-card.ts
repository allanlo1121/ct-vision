import type { NotificationProvider } from "../types"
import { NotificationProviderError } from "../types"

import { sendWecomMessage } from "./client"
import { wecomTemplateCardPayloadSchema } from "./schemas"

export const wecomTemplateCardProvider: NotificationProvider = {
  async send({ recipients, payload }) {
    const result =
      wecomTemplateCardPayloadSchema.safeParse(payload)

    if (!result.success) {
      throw new NotificationProviderError(
        "wecom",
        "INVALID_PAYLOAD",
        result.error.message,
        false
      )
    }

    return sendWecomMessage({
      messageType: "template_card",
      recipients,
      payload: result.data,
    })
  },
}