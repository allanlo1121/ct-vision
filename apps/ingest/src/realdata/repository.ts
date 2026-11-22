import { pool } from "../db/pool"

import {
    getShieldTableName,
    getRealdataColumns,
    invalidateRealdataColumns,
} from "./table-metadata"

import type { TbmRealData } from "./types"

// PostgreSQL 标识符转义
function quoteIdentifier(value: string): string {
    return `"${value.replace(/"/g, '""')}"`
}

// 仅允许采集参数字段，根据实际参数编码规范调整
const PARAMETER_CODE_PATTERN = /^[a-z][0-9]+$/

async function insertRealdata(
    tbmCode: string,
    data: TbmRealData
): Promise<void> {
    const tableName = getShieldTableName(tbmCode)

    const allowedColumns = await getRealdataColumns(tableName)

    const assignmentId = await resolveAssignmentId(
        tbmCode,
        data.sampledAtMs
    )

    console.log("Resolved assignment ID:", assignmentId)


    const entries = Object.entries(data.values).filter(
        ([code, value]) =>
            PARAMETER_CODE_PATTERN.test(code) &&
            allowedColumns.has(code) &&
            value !== undefined
    )

    const columns = [
        "tbm_code",
        "assignment_id",
        "sampled_at",
        ...entries.map(([code]) => code),
    ]

    const values = [
        tbmCode,
        assignmentId,
        new Date(data.sampledAtMs).toISOString(),
        ...entries.map(([, value]) => value),
    ]

    const fields = columns
        .map(quoteIdentifier)
        .join(", ")

    const placeholders = values
        .map((_, index) => `$${index + 1}`)
        .join(", ")

    const sql = `
    insert into tbm.${quoteIdentifier(tableName)} (
      ${fields}
    )
    values (${placeholders})
  `

    await pool.query(sql, values)
}

export const realdataRepository = {
    async insert(
        tbmCode: string,
        data: TbmRealData
    ): Promise<void> {
        try {
            await insertRealdata(tbmCode, data)
        } catch (error) {
            // 42703: undefined_column
            if (
                (error as { code?: string }).code === "42703"
            ) {
                const tableName = getShieldTableName(tbmCode)

                // 表结构发生变化，清除缓存后重新写入一次
                invalidateRealdataColumns(tableName)

                await insertRealdata(tbmCode, data)

                return
            }

            throw error
        }
    },
}




// 查询采样日期对应的施工任务
async function resolveAssignmentId(
    tbmCode: string
): Promise<string | null> {
    const { rows } = await pool.query<{ id: string }>(
        `
    select id
    from tbm.assignments
    where tbm_code = $1
      and end_date is null
    limit 1
    `,
        [tbmCode]
    )

    return rows[0]?.id ?? null
}