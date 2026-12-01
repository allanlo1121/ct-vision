import { z } from "zod"

export const wecomAccessTokenResponseSchema = z.object({
  errcode: z.number().int(),
  errmsg: z.string(),
  access_token: z.string().optional(),
  expires_in: z.number().int().positive().optional(),
})