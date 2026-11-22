

import type { RingCompletedInput } from "../../schemas/ring-completed"
import { assignmentRepository } from "../../services/assignment.respository"
import { parameterControlService } from "../../services/parameter-control-service"

export async function ringCompleted(input: RingCompletedInput) {

    const {
        tbmCode,
        ringNo,
        assignmentId,
    } = input

    const assignment = await assignmentRepository.findById(assignmentId)

    const result = await parameterControlService.getRingStats({
        tbmCode,
        ringNo,
        assignmentId,
    })

    if (!result) {
        throw new Error("Failed to get ring stats")
    }


    return {
        assignment,
        ring: result.ring,
        parameters: result.parameters,
    }
}