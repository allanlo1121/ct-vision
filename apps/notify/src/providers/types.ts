
import type { JSONObject } from "@workspace/shared"
import type { NotificationSendResult } from "@workspace/notification/outbox"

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


export type NotificationSendInput = {
  recipients: string[]
  payload: JSONObject
}



export interface NotificationProvider {
  send(
    input: NotificationSendInput
  ): Promise<NotificationSendResult>
}