
import { createClient } from "@workspace/supabase/server"
import { assertNoError } from "@workspace/supabase/errors"
import { ringPhaseStatsSchema, RingPhaseSummary, ringPhaseSummarySchema } from "./schema";
import type { RingPhaseSummaryRepository } from "./interface";


export const ringPhaseRepo: RingPhaseSummaryRepository = {
    async findLatestByAssignmentId(
        assignmentId: string
    ): Promise<RingPhaseSummary | null> {
        const supabase = await createClient()

        const { data, error } = await supabase
            .schema("tbm")
            .from("v_ring_phase_summary")
            .select("*")
            .eq("assignment_id", assignmentId)
            .order("started_at", { ascending: false })
            .limit(1)
            .maybeSingle()

        assertNoError(error)

        return data ? ringPhaseSummarySchema.parse(data) : null
    },
    async listRecentByAssignmentId(
  assignmentId: string,
  limit = 10
): Promise<RingPhaseSummary[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .schema("tbm")
    .from("v_ring_phase_summary")
    .select("*")
    .eq("assignment_id", assignmentId)
    .order("started_at", { ascending: false })
    .limit(limit)

  assertNoError(error)

  return ringPhaseSummarySchema.array().parse(data ?? [])
}
}; 