import { ParameterPanelShell } from "./parameter-panel-shell"

export interface ParameterListItem {
  key: string
  label: string
  value?: string | number | null
  unit?: string
  digits?: number
}

interface ParameterListPanelProps {
  title: string
  subtitle?: string
  items: ParameterListItem[]
}

function formatValue(
  value: string | number | null | undefined,
  digits?: number
) {
  if (value === null || value === undefined) return "--"

  if (typeof value === "number") {
    if (!Number.isFinite(value)) return "--"
    return digits !== undefined ? value.toFixed(digits) : String(value)
  }

  return value
}

export function ParameterListPanel({
  title,
  subtitle,
  items,
}: ParameterListPanelProps) {
  return (
    <ParameterPanelShell title={title} subtitle={subtitle}>
      <div className="grid">
        {items.map((item) => (
          <div
            key={item.key}
            className="
              grid grid-cols-[1.2fr_1fr_auto]
              items-center
              border-b border-sky-700/40
              bg-cyan-200/70
              last:border-b-0
            "
          >
            <div
              className="
                border-r border-sky-700/40
                bg-gradient-to-b from-sky-700 to-sky-800
                px-3 py-2
                text-sm font-medium text-white
                xl:text-base
              "
            >
              {item.label}
            </div>

            <div
              className="
                px-3 py-2
                text-right font-mono text-base font-semibold
                text-slate-900 tabular-nums
                xl:text-lg
              "
            >
              {formatValue(item.value, item.digits)}
            </div>

            <div
              className="
                px-2 py-2
                text-left text-xs text-slate-700
                xl:text-sm
              "
            >
              {item.unit ?? ""}
            </div>
          </div>
        ))}
      </div>
    </ParameterPanelShell>
  )
}