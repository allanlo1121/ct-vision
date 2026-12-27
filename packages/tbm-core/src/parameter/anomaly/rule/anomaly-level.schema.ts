import { z } from "zod"

export const parameterAnomalyLevelSchema = z.number().nonnegative().nullable()

export type ParameterAnomalyLevel = z.infer<typeof parameterAnomalyLevelSchema>

export const parameterAnomalyLevelConfigSchema = z.object({
  normal_limit: z.number().nonnegative(),
  level_step: z.number().positive(),
})

export type ParameterAnomalyLevelConfig = z.infer<
  typeof parameterAnomalyLevelConfigSchema
>
