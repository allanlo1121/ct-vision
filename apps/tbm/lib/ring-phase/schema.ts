
import { z } from "zod"

import { tbmPhaseTypeSchema } from "@workspace/tbm-core/assignment"


export const ringPhaseStatsSchema = z.object({
  started_at: z.iso.datetime({ offset: true }),
  ended_at: z.iso.datetime({ offset: true }).nullable(),
  duration_seconds: z.number().nonnegative(),
  is_running: z.boolean(),
})

export const ringPhaseSummarySchema = z.object({
  assignment_id: z.uuid(),
  tbm_code: z.string(),
  ring_no: z.number().int(),

  started_at: z.iso.datetime({ offset: true }),
  ended_at: z.iso.datetime({ offset: true }).nullable(),

  current_phase: tbmPhaseTypeSchema.nullable(),
  last_phase: tbmPhaseTypeSchema.nullable(),

  excavation: ringPhaseStatsSchema.nullable(),
  segment_erection: ringPhaseStatsSchema.nullable(),
  waiting: ringPhaseStatsSchema.nullable(),
  stopped: ringPhaseStatsSchema.nullable(),
  fault: ringPhaseStatsSchema.nullable(),
  cutter_change: ringPhaseStatsSchema.nullable(),
  maintenance: ringPhaseStatsSchema.nullable(),
  unknown: ringPhaseStatsSchema.nullable(),
})

export type RingPhaseStats =
  z.infer<typeof ringPhaseStatsSchema>

export type RingPhaseSummary =
  z.infer<typeof ringPhaseSummarySchema>
