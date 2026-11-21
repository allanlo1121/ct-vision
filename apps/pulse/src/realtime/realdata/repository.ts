import { realdataSupabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"

export type RealdataTableName = `shield_${string}`

function getShieldTableName(tbmCode: string): RealdataTableName {
  const normalized = tbmCode.toLowerCase().replace(/[^a-z0-9_]/g, "_")

  return `shield_${normalized}` as RealdataTableName
}


export type RealdataRow = {
  sampled_at: string
  [key: string]: string | number | null
}

export type RealdataQueryBase = {
  tbmCode: string
  parameterCodes: string[]
}

export type FindByTimeRangeInput = RealdataQueryBase & {
  startAt: string
  endAt: string
}

export type FindByRingRangeInput = RealdataQueryBase & {
  assignmentId: string
  startRing: number
  endRing: number
}

const QUERY_LIMITS = {
  maxDurationMs: 60 * 60 * 1000,
  maxRingCount: 10,
  maxParameters: 20,
  maxRows: 2000,
} as const

function prepareQuery(parameterCodes: string[]) {
  const codes = [...new Set(parameterCodes)]

  if (codes.length === 0) return null

  if (codes.length > QUERY_LIMITS.maxParameters) {
    throw new Error("Too many parameters")
  }

  if (!codes.every((code) => /^[a-z][a-z0-9_]*$/.test(code))) {
    throw new Error("Invalid parameter code")
  }

  return ["sampled_at", ...codes].join(",")
}



export const realdataRepository = {
  async findByTimeRange(
    input: FindByTimeRangeInput
  ): Promise<RealdataRow[]> {
    const {
      tbmCode,
      parameterCodes,
      startAt,
      endAt,
    } = input

    const columns = prepareQuery(parameterCodes)
    if (!columns) return []

    const start = Date.parse(startAt)
    const end = Date.parse(endAt)

    if (
      !Number.isFinite(start) ||
      !Number.isFinite(end) ||
      end <= start ||
      end - start > QUERY_LIMITS.maxDurationMs
    ) {
      throw new Error("Invalid time range")
    }

    const tableName = getShieldTableName(tbmCode)

    const { data, error } = await realdataSupabase
      .schema("tbm")
      .from(tableName)
      .select(columns)
      .gte("sampled_at", startAt)
      .lte("sampled_at", endAt)
      .order("sampled_at", { ascending: true })
      .limit(QUERY_LIMITS.maxRows + 1)

    assertNoError(error)

    if ((data ?? []).length > QUERY_LIMITS.maxRows) {
      throw new Error("Realdata query exceeded max rows")
    }

    return (data ?? []) as unknown as RealdataRow[]
  },


  async findByRingRange(
    input: FindByRingRangeInput
  ): Promise<RealdataRow[]> {
    const {
      tbmCode,
      assignmentId,
      parameterCodes,
      startRing,
      endRing,
    } = input

    const columns = prepareQuery(parameterCodes)
    if (!columns) return []

    if (
      !Number.isInteger(startRing) ||
      !Number.isInteger(endRing) ||
      endRing < startRing ||
      endRing - startRing + 1 > QUERY_LIMITS.maxRingCount
    ) {
      throw new Error("Invalid ring range")
    }

    const tableName = getShieldTableName(tbmCode)

    const { data, error } = await realdataSupabase
      .schema("tbm")
      .from(tableName)
      .select(columns)
      .eq("assignment_id", assignmentId)
      .gte("s100100008", startRing)
      .lte("s100100008", endRing)
      .order("sampled_at", { ascending: true })
      .limit(QUERY_LIMITS.maxRows + 1)

    assertNoError(error)

    if ((data ?? []).length > QUERY_LIMITS.maxRows) {
      throw new Error("Realdata query exceeded max rows")
    }

    return (data ?? []) as unknown as RealdataRow[]
  },
}
