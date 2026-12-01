import type { NotificationSendResult } from "@workspace/shared/schemas"

import type { NotificationProvider } from "../types"
import type { WecomSendInput } from "./types"

import { sendWecomMessage } from "./send-message"

export const wecomNotificationProvider: NotificationProvider<WecomSendInput> = {
  async send(input): Promise<NotificationSendResult> {
    const result = await sendWecomMessage(input)

    return {
      code: result.errcode,
      message: result.errmsg ?? "ok",
      messageId: null,
    }
  },
}
