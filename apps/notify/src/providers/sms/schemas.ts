import { z } from "zod"

export const smsTextPayloadSchema = z.object({
  content: z.string().trim().min(1),
})

export type SmsTextPayload = z.infer<
  typeof smsTextPayloadSchema
>