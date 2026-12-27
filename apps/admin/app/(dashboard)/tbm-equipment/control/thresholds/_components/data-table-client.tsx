"use client"

import React from "react"
import { DataTable } from "@/components/data-table/data-table"
import { createColumns } from "./columns"
import { DataTableToolbar } from "./data-table-toolbar"

import { AssignmentParameterThresholdListItem } from "@workspace/tbm-core/parameter"


interface Props {
  data: AssignmentParameterThresholdListItem[]
  assignmentId: string
}

export function DataTableClient({ data, assignmentId }: Props) {
  const columns = React.useMemo(() => createColumns(), [])
  return (
    <DataTable
      columns={columns}
      data={data}
      toolbar={(table) => <DataTableToolbar table={table} assignmentId={assignmentId} />}
      initialColumnVisibility={{
        created_at: false,
        updated_at: false,
        created_by: false,
        updated_by: false,
      }}
    />
  )
}
