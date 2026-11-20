import { TbmCode } from "@workspace/tbm"
import type { TbmAssignmentRepository } from "@workspace/tbm/assignment"
import type { TbmAssignmentListItem } from "@workspace/tbm/assignment"


export interface AdminTbmAssignmentRepository extends TbmAssignmentRepository {
    listByTbmCode(tbmCode: TbmCode | null): Promise<TbmAssignmentListItem[]>
}