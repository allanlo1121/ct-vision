import type { ReactNode } from "react"

import { ParameterPanelShell } from "./parameter-panel-shell"

export type ParameterMatrixValue =
  | number
  | string
  | null
  | undefined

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

function formatValue(
  value: ParameterMatrixValue,
  digits?: number
) {
  if (value === null || value === undefined) {
    return "--"
  }

  if (typeof value === "number") {
    if (!Number.isFinite(value)) return "--"
    return digits !== undefined
      ? value.toFixed(digits)
      : String(value)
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
    <ParameterPanelShell
      subtitle={subtitle}
      hideHeaderTitle
    >
      <table className="h-full w-full table-fixed border-collapse">
        <colgroup>
          <col className="w-[26%]" />
          {columns.map((column) => (
            <col key={column.key} />
          ))}
        </colgroup>

        <thead>
          <tr>
            {/* 左上角：图标 + 标题 */}
            <th
              className="
                border-b border-r border-sky-800/60
                bg-sky-800
                px-2 py-2
                text-left text-sm font-semibold text-white
              "
            >
              <div className="flex items-center gap-1.5">
                {icon && (
                  <span className="shrink-0 text-white [&>svg]:size-4">
                    {icon}
                  </span>
                )}

                <span className="truncate">{title}</span>
              </div>
            </th>

            {/* 横向列标题 */}
            {columns.map((column) => (
              <th
                key={column.key}
                className="
                  border-b border-r border-sky-800/60 last:border-r-0
                  bg-sky-700
                  px-2 py-2
                  text-center text-sm font-medium text-white
                "
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              {/* 纵向行标题 */}
              <th
                scope="row"
                className="
                  border-b border-r border-sky-800/50
                  bg-sky-700
                  px-2 py-2
                  text-left text-sm font-medium text-white
                "
              >
                <div className="flex flex-col leading-tight">
                  <span>{row.label}</span>

                  {row.unit && (
                    <span className="text-xs font-normal text-sky-100/85">
                      ({row.unit})
                    </span>
                  )}
                </div>
              </th>

              {/* 数值 */}
              {columns.map((column, columnIndex) => (
                <td
                  key={`${row.key}-${column.key}`}
                  className={`
                    border-b border-sky-300/80
                    bg-cyan-100/90
                    px-2 py-2
                    text-center font-mono text-base font-semibold
                    text-primary tabular-nums
                    ${columnIndex < columns.length - 1 ? "border-r border-sky-300/80" : ""}
                  `}
                >
                  {formatValue(row.values[column.key], row.digits)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ParameterPanelShell>
  )
}