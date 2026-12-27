import { pool } from "../db/pool"

export type RealdataTableName = `tbm_${string}`

interface TableMetadata {
    columns: Set<string>
    expiresAt: number
}

const tableMetadataCache = new Map<
    RealdataTableName,
    TableMetadata
>()

// 缓存有效期：5分钟
const CACHE_TTL_MS = 5 * 60_000

export function getTbmTableName(
    tbmCode: string
): RealdataTableName {
    const normalized = tbmCode
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, "_")

    return `tbm_${normalized}`
}

export async function getRealdataColumns(
    tableName: RealdataTableName
): Promise<Set<string>> {
    const cached = tableMetadataCache.get(tableName)

    if (cached && cached.expiresAt > Date.now()) {
        return cached.columns
    }

    const { rows } = await pool.query<{
        column_name: string
    }>(
        `
      select column_name
      from information_schema.columns
      where table_schema = 'telemetry'
        and table_name = $1
        and is_generated = 'NEVER'
        and is_identity = 'NO'
    `,
        [tableName]
    )

    if (rows.length === 0) {
        throw new Error(`Realdata table not found: tbm.${tableName.replace(/^tbm_/, "")}`)
    }

    const columns = new Set(
        rows.map((row) => row.column_name)
    )

    tableMetadataCache.set(tableName, {
        columns,
        expiresAt: Date.now() + CACHE_TTL_MS,
    })

    return columns
}

export function invalidateRealdataColumns(
    tableName: RealdataTableName
): void {
    tableMetadataCache.delete(tableName)
}

export function clearRealdataColumnsCache(): void {
    tableMetadataCache.clear()
}