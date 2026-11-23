"use client"

import { ColumnDef, createColumnHelper, RowData } from "@tanstack/react-table"

import { Checkbox } from "@workspace/ui/components/checkbox"

import { type AssignmentParameterThresholdListItem } from "@workspace/tbm-core/parameter"
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header"
import { type DataTableFeatures } from "@/components/data-table/data-table-features"
import { DataTableRowActions } from "./data-table-row-actions"

import { thresholdTypeLabels, severityLabels, type ThresholdType, type Severity } from "@workspace/tbm-core/parameter"


export type DataTableColumn<TData extends RowData> = ColumnDef<
  DataTableFeatures,
  TData,
  any
>

export function createColumns(): DataTableColumn<AssignmentParameterThresholdListItem>[] {


  // Use `accessor` for data columns and `display` for columns without one.
  const columnHelper = createColumnHelper<
    DataTableFeatures,
    AssignmentParameterThresholdListItem
  >()

  return columnHelper.columns([
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
          className="translate-y-[2px]"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          indeterminate={row.getIsSomeSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          className="translate-y-[2px]"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    columnHelper.accessor("parameter_code", {
      meta: {
        label: "参数代码",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="参数代码" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[250px] truncate font-medium">
          {row.getValue("parameter_code")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),

    columnHelper.accessor("parameter_name", {
      meta: {
        label: "名称",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="名称" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">{row.getValue("parameter_name")}</div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("unit", {
      meta: {
        label: "单位",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="单位" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] font-medium">{row.getValue("unit")}</div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("threshold_type", {
      meta: {
        label: "阈值类型",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="阈值类型" />
      ),
      cell: ({ row }) => {
        const type = row.getValue<ThresholdType>("threshold_type")

        return (
          <div className="truncate">{thresholdTypeLabels[type] ?? type}</div>
        )
      },
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("severity", {
      meta: {
        label: "告警级别",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="告警级别" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {severityLabels[row.getValue<Severity>("severity")]}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("threshold_value", {
      meta: {
        label: "阈值",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="阈值" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("threshold_value")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("reference_value", {
      meta: {
        label: "参考值",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="参考值" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("reference_value")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),

    columnHelper.accessor("sort_order", {

      meta: {
        label: "排序",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="排序" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">{row.getValue("sort_order")}</div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),


    columnHelper.display({
      id: "actions",
      cell: ({ row }) => <DataTableRowActions row={row} />,
    }),
  ])
}
