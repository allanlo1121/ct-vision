import { notificationEventRepository } from "../repositories"

import { processNotificationEvent } from "./process-notification-event"

export async function processNotificationEvents(): Promise<void> {
  const events = await notificationEventRepository.findPending(10)

  for (const event of events) {
    await processNotificationEvent(event)
  }
}