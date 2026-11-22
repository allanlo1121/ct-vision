import { z } from "zod"

export const tbmParameterListItemSchema = z.object({
  tbm_code: z.string(),
  parameter_code: z.string(),
  parameter_name: z.string().nullable(),
  parameter_unit: z.string().nullable(),
})

export type TbmParameterListItem = z.infer<
  typeof tbmParameterListItemSchema
>