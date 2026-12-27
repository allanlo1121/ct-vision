import { supabase } from "../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import { CreateNotificationEventInput } from "@workspace/notification"
import { TbmCode } from "@workspace/tbm-core"
import { ringPhaseItemSchema } from "@workspace/tbm-core/ring-phase"
import {
  ringExcavationStatsResultSchema,
  type RingExcavationStatsParams,
  type RingExcavationStatsResult,
} from "@workspace/tbm-core/assignment"

export const notificationEventRepository = {
  async createIfNotExists(
    input: CreateNotificationEventInput
  ): Promise<boolean> {
    const { data, error } = await supabase
      .schema("notification")
      .from("events")
      .upsert(input, {
        onConflict: "dedup_key",
        ignoreDuplicates: true,
      })
      .select("id")
      .maybeSingle()

    assertNoError(error)

    return data !== null
  },
  async existsByDedupKey(dedupKey: string): Promise<boolean> {
    const { data, error } = await supabase
      .schema("notification")
      .from("events")
      .select("id")
      .eq("dedup_key", dedupKey)
      .limit(1)
      .maybeSingle()

    assertNoError(error)

    return data !== null
  },
}

export type RingQueryInput = {
  tbmCode: TbmCode
  assignmentId: string
  ringNo: number
}

export const ringRepository = {
  // 查询时间范围内出现过的环号和每环起止时间
  async findPhaseRecords(input: RingQueryInput) {
    const { tbmCode, assignmentId, ringNo } = input

    const { data, error } = await supabase
      .schema("tbm")
      .from("ring_phase_records")
      .select("*")
      .eq("tbm_code", tbmCode)
      .eq("assignment_id", assignmentId)
      .eq("ring_no", ringNo)
      .order("started_at", { ascending: true })
      .order("id", { ascending: true })
      .limit(1001)

    assertNoError(error)

    if ((data?.length ?? 0) > 1000) {
      throw new Error("阶段记录超过1000条，请缩小查询范围")
    }

    return ringPhaseItemSchema.array().parse(data ?? [])
  },
  async getExcavationStats(
    params: RingExcavationStatsParams
  ): Promise<RingExcavationStatsResult[]> {
    const { data, error } = await supabase
      .schema("tbm")
      .rpc("get_ring_excavation_stats", params)

    assertNoError(error)

    return ringExcavationStatsResultSchema.array().parse(data ?? [])
  },
}
