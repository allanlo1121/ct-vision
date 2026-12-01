import type { NotificationProvider } from "../types"
import { NotificationProviderError } from "../types"

import { sendWecomMessage } from "./client"
import { wecomMarkdownPayloadSchema } from "./schemas"

export const wecomMarkdownProvider: NotificationProvider = {
  async send({ recipients, payload }) {
    const result =
      wecomMarkdownPayloadSchema.safeParse(payload)

    if (!result.success) {
      throw new NotificationProviderError(
        "wecom",
        "INVALID_PAYLOAD",
        result.error.message,
        false
      )
    }

    return sendWecomMessage({
      messageType: "markdown",
      recipients,
      payload: result.data,
    })
  },
}