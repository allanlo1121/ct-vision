
import type { TbmAssignmentContext } from "@workspace/tbm-core/assignment"


export interface TbmAssignmentRepository {
    findCurrent(
        tbmCode: string
    ): Promise<TbmAssignmentContext | null>

    listCurrent(): Promise<TbmAssignmentContext[]>

    listCurrentByTunnelIds(
        tunnelIds: string[]
    ): Promise<TbmAssignmentContext[]>
}