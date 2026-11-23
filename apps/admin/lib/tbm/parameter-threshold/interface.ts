

import type { ThresholdWithParameter, ParameterThresholdRepository } from "@workspace/tbm-core/parameter"

export interface AdminParameterThresholdRepository extends ParameterThresholdRepository {
    listBySubsystem(
        subsystemCode: string | null
    ): Promise<ThresholdWithParameter[]>
}