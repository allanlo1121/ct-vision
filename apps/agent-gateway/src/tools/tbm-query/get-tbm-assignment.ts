import type { z } from "zod"

import { tbmAssignmentAgentSchema, getTbmAssignmentSchema, tbmAssignmentResultSchema } from "../../schemas/assignment"
import { assignmentService } from "../../services/assignment.service"


type Input = z.infer<typeof getTbmAssignmentSchema>

export async function getTbmAssignmentDetails(input: Input) {
    // 使用业务时区 Asia/Shanghai 的当前日期
    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Shanghai",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date())

    const startDate = input.startDate ?? input.endDate ?? today
    const endDate = input.endDate ?? input.startDate ?? today

    const assignments = await assignmentService.listByDateRange({
        tbmCodes: input.tbmCodes?.length ? input.tbmCodes : undefined,
        startDate,
        endDate,
    })

    const items = tbmAssignmentAgentSchema.array().parse(assignments ?? [])

    return tbmAssignmentResultSchema.parse({
        period: {
            startDate,
            endDate,
        },
        total: items.length,
        items,
    })
}