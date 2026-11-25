
import type { TunnelAccessScope } from "@workspace/system/iam"
import type { TbmAssignmentContext } from "@workspace/tbm-core/assignment"
import type { TbmAssignmentRepository } from "./interface"


export async function listAccessibleTbmAssignments(
    scope: TunnelAccessScope,
    repository: TbmAssignmentRepository
): Promise<TbmAssignmentContext[]> {
    if (scope.all) {
        return repository.listCurrent()
    }

    if (scope.tunnelIds.length === 0) {
        return []
    }

    return repository.listCurrentByTunnelIds(scope.tunnelIds)
}