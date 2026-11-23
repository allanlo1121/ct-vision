"use client"

import { type ReactTable, type RowData } from "@tanstack/react-table"
import { X } from "lucide-react"
import { Can } from "@workspace/auth/components"
import { ENTITY } from "@/lib/tbm/subsystem"

import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { DataTableViewOptions } from "@/components/data-table/data-table-view-options"

import { DataTableFacetedFilter } from "@/components/data-table/data-table-faceted-filter"
import { type DataTableFeatures } from "@/components/data-table/data-table-features"

import { aggregationOptions, severityFilterOptions } from "@workspace/tbm-core/parameter"

interface DataTableToolbarProps<TData extends RowData> {
  table: ReactTable<DataTableFeatures, TData>
}

export function DataTableToolbar<TData extends RowData>({
  table
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.state.columnFilters.length > 0
  // console.log("orgTypeOptions", orgTypeOptions)


  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <Input
          placeholder={`查找${ENTITY.label}...`}
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />

        {table.getColumn("aggregation") && (
          <DataTableFacetedFilter
            column={table.getColumn("aggregation")}
            title="统计类型"
            options={aggregationOptions}
          />
        )}
        {table.getColumn("severity") && (
          <DataTableFacetedFilter
            column={table.getColumn("severity")}
            title="严重性"
            options={severityFilterOptions}
          />
        )}
        {table.getColumn("is_enabled") && (
          <DataTableFacetedFilter
            column={table.getColumn("is_enabled")}
            title="是否启用"
            options={[
              { label: "启用", value: "true" },
              { label: "禁用", value: "false" },
            ]}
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
          <CreateDrawer />
        </Can> */}
        {/* <ImportDrawer /> */}
      </div>
    </div>
  )
}
