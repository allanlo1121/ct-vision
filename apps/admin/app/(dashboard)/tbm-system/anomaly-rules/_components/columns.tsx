"use client"

import { ColumnDef, createColumnHelper, RowData } from "@tanstack/react-table"

import { Checkbox } from "@workspace/ui/components/checkbox"

import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header"
import { type DataTableFeatures } from "@/components/data-table/data-table-features"
import { DataTableRowActions } from "./data-table-row-actions"
import { Badge } from "@workspace/ui/components/badge"

import {
  anomalyRuleTypeLabels,
  type AnomalyRuleType,
  AnomalyRule,
} from "@workspace/tbm-core/parameter"

export type DataTableColumn<TData extends RowData> = ColumnDef<
  DataTableFeatures,
  TData,
  any
>

export function createColumns(): DataTableColumn<AnomalyRule>[] {
  // Use `accessor` for data columns and `display` for columns without one.
  const columnHelper = createColumnHelper<DataTableFeatures, AnomalyRule>()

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
    columnHelper.accessor("name", {
      meta: {
        label: "规则名称",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="规则名称" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[250px] truncate font-medium">
          {row.getValue("name")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("rule_type", {
      meta: {
        label: "规则类型",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="规则类型" />
      ),
      cell: ({ row }) => {
        const agg = row.getValue<AnomalyRuleType>("rule_type")

        return (
          <div className="truncate">{anomalyRuleTypeLabels[agg] ?? agg}</div>
        )
      },
      enableSorting: true,
      enableHiding: false,
    }),

    columnHelper.accessor("config", {
      meta: {
        label: "规则",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="规则" />
      ),
      cell: ({ getValue }) => (
        <div className="max-w-[200px] truncate font-medium">
          {JSON.stringify(getValue())}
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    columnHelper.accessor("window_ms", {
      meta: {
        label: "时间窗口",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="时间窗口" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("window_ms")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("min_samples", {
      meta: {
        label: "最小样本数",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="最小样本数" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("min_samples")}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    }),
    columnHelper.accessor("remark", {
      meta: {
        label: "备注",
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="备注" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue("remark")}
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
