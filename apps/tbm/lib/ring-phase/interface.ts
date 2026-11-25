
import type { RingPhaseSummary } from "./schema"

export interface RingPhaseSummaryRepository {
    findLatestByAssignmentId(
        assignmentId: string
    ): Promise<RingPhaseSummary | null>

    listRecentByAssignmentId(
        assignmentId: string,
        limit: number
    ): Promise<RingPhaseSummary[]>

}