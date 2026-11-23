"use client"

import { type ReactTable, type RowData } from "@tanstack/react-table"
import { X } from "lucide-react"

import { ENTITY } from "@/lib/tbm/assignment-parameter-threshold"
import { ImportDrawer } from "./import-drawer"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { DataTableViewOptions } from "@/components/data-table/data-table-view-options"

import { DataTableFacetedFilter } from "@/components/data-table/data-table-faceted-filter"
import { type DataTableFeatures } from "@/components/data-table/data-table-features"

import { thresholdTypeOptions, severityFilterOptions } from "@workspace/tbm-core/parameter"

interface DataTableToolbarProps<TData extends RowData> {
  table: ReactTable<DataTableFeatures, TData>
  assignmentId: string
}

export function DataTableToolbar<TData extends RowData>({
  table,
  assignmentId
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.state.columnFilters.length > 0


  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <Input
          placeholder={`查找${ENTITY.label}...`}
          value={(table.getColumn("parameter_name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("parameter_name")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />

        {table.getColumn("threshold_type") && (
          <DataTableFacetedFilter
            column={table.getColumn("threshold_type")}
            title="阈值类型"
            options={thresholdTypeOptions}
          />
        )}
        {table.getColumn("severity") && (
          <DataTableFacetedFilter
            column={table.getColumn("severity")}
            title="告警等级"
            options={severityFilterOptions}
          />
        )}

        {isFiltered && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => table.resetColumnFilters()}
          >
            重置
            <X />
          </Button>
        )}
      </div>
      <div className="flex items-center gap-2">
        <DataTableViewOptions table={table} />
        {/* <Can permission={{ module: "tbm", action: "write" }}>
          <CreateDrawer parameter_code={rowData.parameter_code} />
        </Can> */}
        <ImportDrawer assignmentId={assignmentId} />
      </div>
    </div>
  )
}
