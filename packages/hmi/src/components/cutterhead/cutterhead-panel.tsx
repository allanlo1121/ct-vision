import { Disc3 } from "lucide-react"

export type CutterheadRotationStatus = "stopped" | "left" | "right" | "unknown"

export interface CutterheadPanelProps {
  // 旋转状态
  rotationStatus?: CutterheadRotationStatus

  // 刀盘转速 rpm
  rotationSpeed?: number | null

  // 刀盘总扭矩 kN·m
  totalTorque?: number | null

  // 累计左转数 r
  totalLeftRevolutions?: number | null

  // 累计右转数 r
  totalRightRevolutions?: number | null

  // 仿形刀行程 mm
  copyCutterStroke?: number | null

  // 千斤顶上下行程差 mm
  verticalStrokeDifference?: number | null

  // 千斤顶左右行程差 mm
  horizontalStrokeDifference?: number | null
}

const rotationStatusConfig = {
  stopped: {
    label: "停止",
    dot: "bg-muted-foreground",
    style: "bg-muted text-muted-foreground",
  },
  left: {
    label: "左转",
    dot: "bg-green-500",
    style: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  right: {
    label: "右转",
    dot: "bg-green-500",
    style: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  unknown: {
    label: "未知",
    dot: "bg-muted-foreground/40",
    style: "bg-muted text-muted-foreground",
  },
} as const

interface DataItemProps {
  label: string
  value?: number | null
  unit: string
  digits?: number
}

function DataItem({ label, value, unit, digits = 0 }: DataItemProps) {
  const displayValue =
    typeof value === "number" && Number.isFinite(value)
      ? value.toFixed(digits)
      : "--"

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_3rem] items-baseline gap-x-2 py-1.5">
      <span className="text-sm font-medium text-muted-foreground xl:text-base">
        {label}
      </span>

      <span className="text-right font-mono text-lg leading-tight font-semibold text-primary tabular-nums xl:text-xl">
        {displayValue}
      </span>

      <span className="text-left text-xs text-muted-foreground xl:text-sm">
        {unit}
      </span>
    </div>
  )
}

function RotationStatus({ status }: { status: CutterheadRotationStatus }) {
  const config = rotationStatusConfig[status]

  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <span className="text-sm font-medium text-muted-foreground xl:text-base">
        旋转状态
      </span>

      <div
        className={`flex min-w-20 items-center justify-center gap-2 rounded-md px-3 py-1 text-sm font-medium xl:text-base ${config.style} `}
      >
        <span className={`size-3 shrink-0 rounded-full ${config.dot}`} />

        {config.label}
      </div>
    </div>
  )
}

export function CutterheadPanel({
  rotationStatus = "unknown",
  rotationSpeed,
  totalTorque,
  totalLeftRevolutions,
  totalRightRevolutions,
  copyCutterStroke,
  verticalStrokeDifference,
  horizontalStrokeDifference,
}: CutterheadPanelProps) {
  return (
    <section className="w-full min-w-0 overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
      {/* 标题 */}
      <header className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
        <Disc3 className="size-5 text-primary" />

        <h3 className="text-base font-semibold xl:text-lg">刀盘</h3>

        <span className="ml-auto text-xs tracking-wider text-muted-foreground">
          CUTTERHEAD
        </span>
      </header>

      {/* 参数区域 */}
      <div className="divide-y divide-border px-4 py-1">
        {/* 旋转状态 */}
        <RotationStatus status={rotationStatus} />

        {/* 运行参数 */}
        <div className="py-1">
          <DataItem label="转速" value={rotationSpeed} unit="rpm" digits={2} />

          <DataItem label="总扭矩" value={totalTorque} unit="kN·m" />
        </div>

        {/* 累计转数 */}
        <div className="py-1">
          <DataItem label="累计左转数" value={totalLeftRevolutions} unit="r" />

          <DataItem label="累计右转数" value={totalRightRevolutions} unit="r" />
        </div>

        {/* 仿形刀 */}
        <div className="py-1">
          <DataItem label="仿形刀行程" value={copyCutterStroke} unit="mm" />
        </div>

        {/* 千斤顶行程差 */}
        <div className="py-1">
          <DataItem
            label="千斤顶上下行程差"
            value={verticalStrokeDifference}
            unit="mm"
          />

          <DataItem
            label="千斤顶左右行程差"
            value={horizontalStrokeDifference}
            unit="mm"
          />
        </div>
      </div>
    </section>
  )
}
