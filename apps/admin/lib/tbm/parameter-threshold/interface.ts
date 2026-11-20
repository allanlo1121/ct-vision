

import type { ThresholdWithParameter, ParameterThresholdRepository } from "@workspace/tbm/parameter"

export interface AdminParameterThresholdRepository extends ParameterThresholdRepository {
    listBySubsystem(
        subsystemCode: string | null
    ): Promise<ThresholdWithParameter[]>
}