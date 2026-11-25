import { z } from "zod"

export const tunnelAccessScopeSchema = z.object({
  all: z.boolean(),
  tunnelIds: z.array(z.uuid()),
})

export type TunnelAccessScope = z.infer<
  typeof tunnelAccessScopeSchema
>