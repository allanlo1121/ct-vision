import type { NotificationProvider } from "./types"

import { NotificationProviderError } from "./types"

import type { NotificationChannel } from "@workspace/shared"

import {
  wecomTextProvider,
  wecomMarkdownProvider,
  wecomTextcardProvider,
  wecomTemplateCardProvider,
} from "./wecom"

import { smsTextProvider } from "./sms"

type NotificationProviderMap = Partial<
  Record<NotificationChannel, Record<string, NotificationProvider>>
>

const providers: NotificationProviderMap = {
  sms: {
    text: smsTextProvider,
  },

  wecom: {
    text: wecomTextProvider,
    markdown: wecomMarkdownProvider,
    textcard: wecomTextcardProvider,
    template_card: wecomTemplateCardProvider,
  },
}

export const notificationProviderRegistry = {
  get(
    channel: NotificationChannel,
    messageTypeCode: string
  ): NotificationProvider {
    const channelProviders = providers[channel]

    console.log("Channel providers:", channelProviders)
    console.log("Requested message type code:", messageTypeCode)

    const provider =
      channelProviders && Object.hasOwn(channelProviders, messageTypeCode)
        ? channelProviders[messageTypeCode]
        : undefined

    if (!provider) {
      throw new NotificationProviderError(
        channel,
        "UNSUPPORTED_MESSAGE_TYPE",
        `不支持的通知方式: ${channel}/${messageTypeCode}`,
        false
      )
    }

    return provider
  },
}
