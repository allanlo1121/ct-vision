
import type { TbmAssignmentContext } from "@workspace/tbm/assignment"


export interface PulseAssignmentRepository {
    findCurrent(
        tbmCode: string
    ): Promise<TbmAssignmentContext | null>

    listCurrent(): Promise<TbmAssignmentContext[]>
}