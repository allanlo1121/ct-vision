"use client"

import type { ReactNode } from "react"
import { type ReactTable, type RowData } from "@tanstack/react-table"
import { X } from "lucide-react"
import { Can } from "@workspace/auth/components"
import { ENTITY } from "@/lib/tbm/parameter"

import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { DataTableViewOptions } from "@/components/data-table/data-table-view-options"
import { DataTableFacetedFilter } from "@/components/data-table/data-table-faceted-filter"
import { type DataTableFeatures } from "@/components/data-table/data-table-features"

import { CreateDrawer } from "./create-drawer"

export const isRealdataEnabledOptions = [
  { label: "保存", value: "true" },
  { label: "不保存", value: "false" },
]


interface DataTableToolbarProps<TData extends RowData> {
  table: ReactTable<DataTableFeatures, TData>
  children?: ReactNode
}

export function DataTableToolbar<TData extends RowData>({
  table,
  children,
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
        {table.getColumn("is_realdata_enabled") && (
          <DataTableFacetedFilter
            column={table.getColumn("is_realdata_enabled")}
            title="保存状态"
            options={isRealdataEnabledOptions}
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
      {children && <div>{children}</div>}
      <div className="flex items-center gap-2">
        <DataTableViewOptions table={table} />
        <Can permission={{ module: "tbm", action: "write" }}>
          <CreateDrawer />
        </Can>
        {/* <ImportDrawer /> */}
      </div>
    </div>
  )
}
