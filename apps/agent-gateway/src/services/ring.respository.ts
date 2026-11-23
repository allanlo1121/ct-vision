import { supabase } from "../db/supabase"
import { z } from "zod"
import { assertNoError } from "@workspace/supabase/errors"


import { ringPhaseSchema, ringProgressSchema, ringRecordsBaseInputSchema } from "../schemas/ring"

const ringQueryInputSchema = ringRecordsBaseInputSchema.omit({
    includePhases: true
})

export type RingQueryInput = z.infer<typeof ringQueryInputSchema>

export const ringRepository = {
    // 查询时间范围内出现过的环号和每环起止时间
    async findPhaseRecords(input: RingQueryInput) {

        const { tbmCodes, startTime, endTime } = input

        let query = supabase
            .schema("tbm")
            .from("ring_phase_records")
            .select(`
                id,
                assignment_id,
                tbm_code,
                ring_no,
                tbm_phase_type,
                started_at,
                ended_at,
                start_chainage,
                end_chainage
                `)
            .lt("started_at", endTime)
            .or(`ended_at.is.null,ended_at.gt.${startTime}`)

        if (tbmCodes?.length) {
            query = query.in("tbm_code", tbmCodes)
        }

        const { data, error } = await query
            .order("started_at", { ascending: true })
            .order("id", { ascending: true })
            .limit(1001)

        assertNoError(error)

        if ((data?.length ?? 0) > 1000) {
            throw new Error("阶段记录超过1000条，请缩小查询范围")
        }

        return ringPhaseSchema.array().parse(data ?? [])
    },

    // 查询时间范围内的阶段原始记录
    async findRingRecords(input: RingQueryInput) {

        const { tbmCodes, startTime, endTime } = input
        // Supabase SELECT
        let query = supabase
            .schema("tbm")
            .from("v_ring_records_summary")
            .select("*")
            .lt("started_at", endTime)
            .or(`ended_at.gt.${startTime},ended_at.is.null`)

        if (tbmCodes?.length) {
            query = query.in("tbm_code", tbmCodes)
        }

        const { data, error } = await query
            .order("started_at", { ascending: true })

        assertNoError(error)

        return ringProgressSchema.array().parse(data ?? [])
    },
}
