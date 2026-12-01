// import type { NotificationChannel } from "@workspace/shared"

// const CHANNEL_BATCH_CONFIG = {
//   sms: {
//     separator: ",",
//     batchSize: 100,
//   },
//   wecom: {
//     separator: "|",
//     batchSize: 1000,
//   },
// } satisfies Record<
//   NotificationChannel,
//   {
//     separator: string
//     batchSize: number
//   }
// >

// export function buildRecipientBatches(
//   channel: NotificationChannel,
//   recipients: string[]
// ): string[] {
//   const values = [
//     ...new Set(recipients.map((item) => item.trim()).filter(Boolean)),
//   ].sort()

//   const { separator, batchSize } = CHANNEL_BATCH_CONFIG[channel]

//   const batches: string[] = []

//   for (let i = 0; i < values.length; i += batchSize) {
//     batches.push(values.slice(i, i + batchSize).join(separator))
//   }

//   return batches
// }
