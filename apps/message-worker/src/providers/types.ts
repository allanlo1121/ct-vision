export interface NotificationSendInput {
  recipient: string
  title: string
  content: string
}

import { type NotificationSendResult } from "@workspace/shared/schemas"

// export interface NotificationProvider {
//     send(
//         input: NotificationSendInput
//     ): Promise<NotificationSendResult>
// }

export class NotificationProviderError extends Error {
  constructor(
    public readonly channel: string,
    public readonly code: number | string,
    message: string,
    public readonly retryable: boolean = true
  ) {
    super(message)
    this.name = "NotificationProviderError"
  }
}

export interface NotificationProvider<TInput = NotificationSendInput> {
  send(input: TInput): Promise<NotificationSendResult>
}


import type { WecomSendInput } from "./wecom/types"

export interface NotificationInputMap {
  sms: NotificationSendInput
  wecom: WecomSendInput
}

export type NotificationChannelCode =
  keyof NotificationInputMap

export type NotificationProviderMap = {
  [K in NotificationChannelCode]:
    NotificationProvider<NotificationInputMap[K]>
}