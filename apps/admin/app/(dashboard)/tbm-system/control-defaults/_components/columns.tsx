"use client"

import { ColumnDef, createColumnHelper, RowData } from "@tanstack/react-table"

import { Checkbox } from "@workspace/ui/components/checkbox"

import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header"
import { type DataTableFeatures } from "@/components/data-table/data-table-features"
import { DataTableRowActions } from "./data-table-row-actions"
import { Badge } from "@workspace/ui/components/badge"

import {
  aggregationStatusLabels,
  type Aggregation,
  ControlRuleWithParameter,
} from "@workspace/tbm-core/parameter"

export type DataTableColumn<TData extends RowData> = ColumnDef<
  DataTableFeatures,
  TData,
  any
>

export function createColumns(): DataTableColumn<ControlRuleWithParameter>[] {
  // Use `accessor` for data columns and `display` for columns without one.
  const columnHelper = createColumnHelper<
    DataTableFeatures,
    ControlRuleWithParameter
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
        label: "编码",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="编码" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[250px] truncate font-medium">
          {row.getValue("parameter_code")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),

    columnHelper.accessor((row) => row.parameter?.name, {
      id: "parameter_name",
      meta: {
        label: "参数名称",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="名称" />
      ),
      cell: ({ getValue }) => (
        <div className="max-w-[200px] truncate font-medium">{getValue()}</div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor((row) => row.parameter?.unit, {
      id: "unit",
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
    columnHelper.accessor("aggregation", {
      meta: {
        label: "统计方式",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="统计方式" />
      ),
      cell: ({ row }) => {
        const agg = row.getValue<Aggregation>("aggregation")

        return (
          <div className="truncate">{aggregationStatusLabels[agg] ?? agg}</div>
        )
      },
      enableSorting: true,
      enableHiding: false,
    }),

    columnHelper.accessor("target_value", {
      meta: {
        label: "目标值",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="目标值" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("target_value")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("min_value", {
      meta: {
        label: "控制下限",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="控制下限" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("min_value")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("max_value", {
      meta: {
        label: "控制上限",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="控制上限" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("max_value")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("description", {
      meta: {
        label: "控制描述",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="控制描述" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("description")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),

    columnHelper.accessor("is_enabled", {
      meta: {
        label: "是否启用",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="是否启用" />
      ),
      cell: ({ row }) => {
        const enabled = row.original.is_enabled

        return (
          <Badge variant={enabled ? "secondary" : "destructive"}>
            {enabled ? "已启用" : "已禁用"}
          </Badge>
        )
      },
      enableSorting: false,
      enableHiding: true,
    }),

    columnHelper.display({
      id: "actions",
      cell: ({ row }) => <DataTableRowActions row={row} />,
    }),
  ])
}
