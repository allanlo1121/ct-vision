

import { ringService } from "../../services/ring.service"
import { GetRingRecordsInput, ringRecordAgentSchema, ringRecordResultSchema } from "../../schemas/ring"

export async function getRingRecords(input: GetRingRecordsInput) {

    const {
        tbmCodes = [],
        includePhases = false,
    } = input

    // 默认结束时间为当前时间
    const endTime = input.endTime ?? new Date().toISOString()

    // 默认开始时间为结束时间往前12小时
    const startTime = input.startTime
        ?? new Date(Date.parse(endTime) - 12 * 60 * 60 * 1000).toISOString()

    const records = await ringService.findByDateRange({
        tbmCodes,
        startTime,
        endTime,
        includePhases,
    })

    const items = ringRecordAgentSchema.array().parse(records)

    return ringRecordResultSchema.parse({
        period: {
            startTime,
            endTime,
        },
        total: items.length,
        items,
    })

}