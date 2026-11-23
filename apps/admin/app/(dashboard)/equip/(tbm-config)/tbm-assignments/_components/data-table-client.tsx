"use client"

import React from "react"
import { DataTable } from "@/components/data-table/data-table"
import { createColumns } from "./columns"
import { DataTableToolbar } from "./data-table-toolbar"

import { TbmAssignmentListItem } from "@workspace/tbm-core/assignment"

interface Props {
  data: TbmAssignmentListItem[]
  tbmCode: string | null
}

export function DataTableClient({ data, tbmCode }: Props) {
  const columns = React.useMemo(() => createColumns(), [])
  return (
    <DataTable
      columns={columns}
      data={data}
      toolbar={(table) => <DataTableToolbar table={table} tbmCode={tbmCode} />}
      initialColumnVisibility={{
        created_at: false,
        updated_at: false,
        created_by: false,
        updated_by: false,
      }}
    />
  )
}
