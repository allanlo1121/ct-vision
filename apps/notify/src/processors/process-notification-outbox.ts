import { notificationOutboxRepository } from "../repositories"

import { processNotificationMessage } from "./process-notification-message"

export async function processNotificationOutbox(): Promise<void> {
      console.log("[Delivery] 开始轮询")
  // 原子领取待发送任务
  const messages = await notificationOutboxRepository.claimPending(1)

  for (const message of messages) {
    console.log("[Outbox] 领取任务:", {
      id: message.id,
      channel: message.channel,
      message_type_code: message.message_type_code,
      keys: Object.keys(message),
    })
    try {
      await processNotificationMessage(message)
    } catch (error) {
      console.error("通知任务处理异常", {
        outboxId: message.id,
        channel: message.channel,
        error,
      })
    }
  }
}
