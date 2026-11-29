import type { ReactNode } from "react"

import { ParameterPanelShell } from "./parameter-panel-shell"

export interface ParameterListItem {
  key: string
  label: string

  value?: string | number | null
  unit?: string
  digits?: number

  content?: ReactNode
}

export interface ParameterListPanelProps {
  title: string
  subtitle?: string
  icon?: ReactNode

  items: ParameterListItem[]

  labelWidth?: string
  className?: string
}

function formatValue(value: ParameterListItem["value"], digits?: number) {
  if (value == null) return "--"

  if (typeof value === "number") {
    if (!Number.isFinite(value)) return "--"

    return digits == null ? String(value) : value.toFixed(digits)
  }

  return value
}

export function ParameterListPanel({
  title,
  subtitle,
  icon,
  items,
  labelWidth = "46%",
  className,
}: ParameterListPanelProps) {
  return (
    <ParameterPanelShell
      title={title}
      subtitle={subtitle}
      icon={icon}
      className={className}
    >
      <div
        className="grid h-full min-h-0 w-full"
        style={{
          gridTemplateRows: `repeat(${Math.max(items.length, 1)}, minmax(0, 1fr))`,
        }}
      >
        {items.map((item) => (
          <div
            key={item.key}
            className="grid min-h-0 min-w-0 border-b border-hmi-border last:border-b-0"
            style={{
              gridTemplateColumns: `${labelWidth} minmax(0, 1fr)`,
            }}
          >
            {/* 参数名称 */}
            <div className="flex min-w-0 items-center justify-center border-r border-hmi-border bg-hmi-label px-2 text-sm font-medium text-hmi-label-foreground xl:text-base">
              <span className="truncate text-center">{item.label}</span>
            </div>

            {/* 参数数值 */}
            <div className="flex min-w-0 items-center bg-hmi-value px-2 text-hmi-value-foreground">
              {item.content != null ? (
                <div className="flex w-full items-center justify-center">
                  {item.content}
                </div>
              ) : (
                <div className="grid w-full grid-cols-[minmax(0,1fr)_3rem] items-baseline gap-2">
                  {/* 数值 */}
                  <span className="truncate text-right font-mono text-base font-semibold tabular-nums xl:text-lg">
                    {formatValue(item.value, item.digits)}
                  </span>

                  {/* 单位 */}
                  <span className="text-left text-xs text-muted-foreground">
                    {item.unit ?? ""}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </ParameterPanelShell>
  )
}
