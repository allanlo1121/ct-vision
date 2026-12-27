import { TbmCode } from "@workspace/tbm-core"
import type { TbmAssignmentRepository } from "@workspace/tbm-core/assignment"
import type { TbmAssignmentListItem } from "@workspace/tbm-core/assignment"


export interface AdminTbmAssignmentRepository extends TbmAssignmentRepository {
    listByTbmCode(tbmCode: TbmCode | null): Promise<TbmAssignmentListItem[]>
}