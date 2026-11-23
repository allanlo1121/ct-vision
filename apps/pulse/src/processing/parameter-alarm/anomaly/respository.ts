import { supabase } from "../../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"

import {
    type CreateAnomalyDetectionInput,
    AnomalyDetectionRepository,
} from "@workspace/tbm-core/parameter"

export const anomalyDetectionRepository: Pick<
    AnomalyDetectionRepository,
    "create"
> = {
    async create(
        input: CreateAnomalyDetectionInput
    ): Promise<void> {

        const { error } = await supabase
            .schema("tbm")
            .from("parameter_anomaly_detections")
            .insert(input)

        assertNoError(error)

    },
}
