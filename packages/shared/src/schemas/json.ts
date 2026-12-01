import { z } from "zod"

export const jsonTypeSchema = z.json()

export const jsonObjectSchema = z.record(
  z.string(),
  jsonTypeSchema
)

export type JSONType = z.infer<typeof jsonTypeSchema>

export type JSONObject = z.infer<typeof jsonObjectSchema>