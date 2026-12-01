import type { NotificationProvider } from "./types"
import { wecomNotificationProvider } from "./wecom"
import { smsNotificationProvider } from "./sms"

const providers: NotificationProviderMap = {
  sms: smsNotificationProvider,
  wecom: wecomNotificationProvider,
}

export const notificationProviderRegistry = {
  get<K extends NotificationChannelCode>(
    channelCode: K
  ): NotificationProviderMap[K] {
    return providers[channelCode]
  },
}