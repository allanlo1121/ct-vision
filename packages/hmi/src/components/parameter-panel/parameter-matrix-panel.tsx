import { Fragment, type ReactNode } from "react"

import { ParameterPanelShell } from "./parameter-panel-shell"

export type ParameterMatrixValue = number | string | null | undefined

export interface ParameterMatrixColumn {
  key: string
  label: string
}

export interface ParameterMatrixRow {
  key: string
  label: string
  unit?: string
  digits?: number
  values: Record<string, ParameterMatrixValue>
}

export interface ParameterMatrixPanelProps {
  title: string
  subtitle?: string
  icon?: ReactNode
  columns: ParameterMatrixColumn[]
  rows: ParameterMatrixRow[]
}

function formatValue(value: ParameterMatrixValue, digits?: number) {
  if (value === null || value === undefined) {
    return "--"
  }

  if (typeof value === "number") {
    if (!Number.isFinite(value)) return "--"
    return digits !== undefined ? value.toFixed(digits) : String(value)
  }

  return value
}

export function ParameterMatrixPanel({
  title,
  subtitle,
  icon,
  columns,
  rows,
}: ParameterMatrixPanelProps) {
  return (
    <ParameterPanelShell hideHeader>
      <div
        className="grid h-full min-h-0 w-full"
        style={{
          gridTemplateColumns: `26% repeat(${columns.length}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows.length + 1}, minmax(0, 1fr))`,
        }}
      >
        {/* 左上角：图标 + 标题 */}
        <div
          title={subtitle}
          className="flex min-w-0 items-center gap-1.5 border-r border-b border-hmi-border bg-hmi-header px-2 text-base font-semibold text-hmi-header-foreground"
        >
          {icon && <span className="shrink-0 [&>svg]:size-4">{icon}</span>}

          <span className="truncate">{title}</span>
        </div>

        {/* 横向列标题 */}
        {columns.map((column) => (
          <div
            key={column.key}
            className="flex min-w-0 items-center justify-center border-r border-b border-hmi-border bg-hmi-header px-2 text-base font-medium text-hmi-header-foreground last:border-r-0"
          >
            {column.label}
          </div>
        ))}

        {/* 参数数据 */}
        {rows.map((row, rowIndex) => (
          <Fragment key={row.key}>
            {/* 纵向标题 */}
            <div
              className={`flex min-w-0 items-center justify-center border-r border-hmi-border bg-hmi-label px-2 text-base font-medium text-hmi-label-foreground ${rowIndex < rows.length - 1 ? "border-b" : ""} `}
            >
              <span className="truncate text-center">
                {row.label}

                {row.unit && (
                  <span className="ml-1 text-xs font-normal text-muted-foreground">
                    ({row.unit})
                  </span>
                )}
              </span>
            </div>

            {/* 参数数值 */}
            {columns.map((column, columnIndex) => (
              <div
                key={column.key}
                className={`flex min-w-0 items-center justify-center border-hmi-border bg-hmi-value px-2 font-mono text-base font-semibold text-hmi-value-foreground tabular-nums ${rowIndex < rows.length - 1 ? "border-b" : ""} ${columnIndex < columns.length - 1 ? "border-r" : ""} `}
              >
                {formatValue(row.values[column.key], row.digits)}
              </div>
            ))}
          </Fragment>
        ))}
      </div>
    </ParameterPanelShell>
  )
}
