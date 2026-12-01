import type { NotificationProvider } from "../types"
import { NotificationProviderError } from "../types"

import { smsTextPayloadSchema } from "./schemas"
import { sendSmsMessage } from "./client"

export const smsTextProvider: NotificationProvider = {
  async send({ recipients, payload }) {
    const result = smsTextPayloadSchema.safeParse(payload)

    if (!result.success) {
      throw new NotificationProviderError(
        "sms",
        "INVALID_PAYLOAD",
        result.error.message,
        false
      )
    }

    return sendSmsMessage({
      recipients,
      content: result.data.content,
    })
  },
}
