import { z } from "zod"
import { tbmCodeSchema, timestampSchema } from "@workspace/shared/schemas"
import { ringPhaseRecordBaseSchema } from "@workspace/tbm-core/assignment"

export const ringRecordsBaseInputSchema = z.object({
    tbmCodes: z.array(tbmCodeSchema).optional().describe("需要查询的盾构机编码列表"),
    startTime: timestampSchema.optional().describe("查询开始时间，ISO 8601格式，包含时区"),
    endTime: timestampSchema.optional().describe("查询结束时间，ISO 8601格式，包含时区"),
    includePhases: z.boolean().default(false).describe(
        "是否返回施工阶段明细。false返回每环起止时间；true返回掘进、拼装等各阶段起止时间，查询时间范围最多24小时"
    ),
})

export const getRingRecordsSchema =
    ringRecordsBaseInputSchema.superRefine((data, ctx) => {
        const { startTime, endTime, includePhases } = data

        // 时间不完整时，交给 Tool 补齐默认值
        if (!startTime || !endTime) return

        const start = Date.parse(startTime)
        const end = Date.parse(endTime)

        if (!Number.isFinite(start) || !Number.isFinite(end)) {
            return
        }

        if (end <= start) {
            ctx.addIssue({
                code: "custom",
                path: ["endTime"],
                message: "结束时间必须晚于开始时间",
            })
            return
        }

        if (
            includePhases &&
            end - start > 24 * 60 * 60 * 1000
        ) {
            ctx.addIssue({
                code: "custom",
                path: ["endTime"],
                message: "查询施工阶段明细时，时间范围不能超过24小时",
            })
        }
    })

export type GetRingRecordsInput = z.infer<typeof getRingRecordsSchema>

export const ringRecordAgentSchema =
    ringPhaseRecordBaseSchema
        .pick({
            assignment_id: true,
            tbm_code: true,
            ring_no: true,
            tbm_phase_type: true,
            started_at: true,
            ended_at: true,
        })
        .extend({
            tbm_phase_type: ringPhaseRecordBaseSchema.shape
                .tbm_phase_type
                .nullable()
                .describe("施工阶段类型；null表示按环汇总，不区分阶段"),
        })

export const ringPhaseSchema = ringPhaseRecordBaseSchema

export const ringProgressSchema = ringRecordAgentSchema.omit({
    tbm_phase_type: true
}).describe("环进度记录，省略施工阶段类型")

export type RingPhase = z.infer<typeof ringPhaseSchema>
export type RingProgress = z.infer<typeof ringProgressSchema>
export type RingRecordAgent = z.infer<typeof ringRecordAgentSchema>



export const ringRecordResultSchema = z.object({
    period: z.object({
        startTime: z.string().describe("返回开始时间"),
        endTime: z.string().describe("返回结束时间"),
    }).describe("返回查询时间范围"),
    total: z.number().int().describe("返回总记录数"),
    items: z.array(ringRecordAgentSchema).describe("返回细目"),
})


