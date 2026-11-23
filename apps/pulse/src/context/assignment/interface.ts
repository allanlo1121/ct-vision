
import type { TbmAssignmentContext } from "@workspace/tbm-core/assignment"


export interface PulseAssignmentRepository {
    findCurrent(
        tbmCode: string
    ): Promise<TbmAssignmentContext | null>

    listCurrent(): Promise<TbmAssignmentContext[]>
}