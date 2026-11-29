import { MoveHorizontal, MoveVertical } from "lucide-react"

import { ParameterPanelShell } from "../parameter-panel"
import type { GuidancePoint } from "./types"

export interface GuidanceDeviationPanelProps {
  hideHeader?: boolean
  frontPoint?: GuidancePoint
  middlePoint?: GuidancePoint
  rearPoint?: GuidancePoint

  predictedHorizontal?: number | null
  predictedVertical?: number | null
  predictionDistance?: number
}

function formatValue(value?: number | null) {
  return typeof value === "number" && Number.isFinite(value)
    ? value.toFixed(0)
    : "--"
}

function AxisSection({
  icon,
  title,
  values,
  predicted,
  predictionDistance = 5,
}: {
  icon: React.ReactNode
  title: string
  values: {
    rear?: number | null
    middle?: number | null
    front?: number | null
  }
  predicted?: number | null
  predictionDistance?: number
}) {
  return (
    <div className="grid min-h-0 grid-rows-[auto_auto_minmax(0,1fr)_auto] border-b border-hmi-border last:border-b-0">
      {/* 标题 */}
      <div className="flex items-center justify-center gap-1.5 border-b border-hmi-border bg-hmi-header px-2 py-1 text-xs font-semibold text-hmi-header-foreground">
        {icon}
        {title}
      </div>

      {/* 数值 */}
      <div className="grid grid-cols-3 border-b border-hmi-border">
        {[
          { label: "后", value: values.rear },
          { label: "铰", value: values.middle },
          { label: "切", value: values.front },
        ].map((item, index) => (
          <div
            key={item.label}
            className={`flex items-center justify-center gap-2 bg-hmi-value px-2 py-1 ${
              index < 2 ? "border-r border-hmi-border" : ""
            }`}
          >
            <div className="text-center text-xs font-medium text-hmi-label-foreground">
              {item.label}
            </div>
            <div className="text-center font-mono text-base font-semibold text-hmi-value-foreground tabular-nums">
              {formatValue(item.value)}
            </div>
          </div>
        ))}
      </div>

      {/* 简化趋势线占位 */}
      <div className="flex min-h-0 items-center justify-center bg-card px-2 py-1">
        <div className="relative h-full min-h-0 max-h-8 w-full">
          <div className="absolute top-1/2 left-0 h-[2px] w-full -translate-y-1/2 bg-primary/25" />
          <div className="absolute top-1/2 left-1/2 h-4 w-[2px] -translate-x-1/2 -translate-y-1/2 bg-primary/40" />

          <svg
            viewBox="0 0 100 24"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <polyline
              points="4,14 50,12 96,10"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2"
            />
            <polygon
              points="96,10 91,7 91,13"
              fill="var(--primary)"
            />
          </svg>
        </div>
      </div>

      {/* 预测偏差 */}
      <div className="bg-hmi-label px-2 py-1 text-center text-xs text-hmi-label-foreground">
        {predictionDistance}m 后盾头{title}偏差(mm)：{" "}
        <span className="font-mono font-semibold text-primary">
          {formatValue(predicted)}
        </span>
      </div>
    </div>
  )
}

export function GuidanceDeviationPanel({
  hideHeader = false,
  frontPoint,
  middlePoint,
  rearPoint,
  predictedHorizontal,
  predictedVertical,
  predictionDistance = 5,
}: GuidanceDeviationPanelProps) {
  return (
    <ParameterPanelShell title="轴线偏差" subtitle="DEVIATION" hideHeader={hideHeader}>
      <div className="grid h-full min-h-0 grid-rows-2">
        <AxisSection
          icon={<MoveHorizontal className="size-4" />}
          title="水平偏差"
          values={{
            rear: rearPoint?.horizontal,
            middle: middlePoint?.horizontal,
            front: frontPoint?.horizontal,
          }}
          predicted={predictedHorizontal}
          predictionDistance={predictionDistance}
        />

        <AxisSection
          icon={<MoveVertical className="size-4" />}
          title="垂直偏差"
          values={{
            rear: rearPoint?.vertical,
            middle: middlePoint?.vertical,
            front: frontPoint?.vertical,
          }}
          predicted={predictedVertical}
          predictionDistance={predictionDistance}
        />
      </div>
    </ParameterPanelShell>
  )
}
