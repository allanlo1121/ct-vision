import type { ReactNode } from "react"
import { cn } from "cn"

export type OperationMode = "excavation" | "erection" | "unknown"

export interface OperationOverviewProps {
  compact?: boolean
  logo?: ReactNode

  // 当前环号
  ringNo?: number | null

  // 运行状态
  mode?: OperationMode
  isExcavating?: boolean
  excavationStartConfirmed?: boolean
  excavationEndConfirmed?: boolean

  // 掘进时间
  excavationStartTime?: string
  excavationEndTime?: string
  totalExcavationMinutes?: number | null
  actualExcavationMinutes?: number | null

  // 行程及里程
  actualStroke?: number | null
  targetStroke?: number | null
  currentMileage?: number | null
  totalDistance?: number | null

  // 通讯及报警
  plcOnline?: boolean
  hasAlarm?: boolean

  // 数据更新时间
  sampledAt?: string
}

interface StatusIndicatorProps {
  label: string
  active?: boolean
  color?: "green" | "yellow" | "red"
}

const statusColors = {
  green: "bg-green-500",
  yellow: "bg-yellow-500",
  red: "bg-red-500",
}

function StatusIndicator({
  label,
  active,
  color = "green",
}: StatusIndicatorProps) {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap">
      <span
        className={`size-3 shrink-0 rounded-full border border-border ${
          active ? statusColors[color] : "bg-muted-foreground/30"
        }`}
      />

      <span
        className={`text-xs ${
          active ? "text-foreground" : "text-muted-foreground"
        }`}
      >
        {label}
      </span>
    </div>
  )
}

interface ModeIndicatorProps {
  label: string
  active?: boolean
  color?: "green" | "yellow"
}

function ModeIndicator({ label, active, color = "green" }: ModeIndicatorProps) {
  const activeClass =
    color === "yellow"
      ? "border-yellow-500/40 bg-yellow-500/15 text-yellow-600 dark:text-yellow-400"
      : "border-green-500/40 bg-green-500/15 text-green-600 dark:text-green-400"

  return (
    <div
      className={`rounded-sm border px-3 py-1 text-center text-xs font-medium ${
        active ? activeClass : "border-border bg-muted text-muted-foreground"
      }`}
    >
      {label}
    </div>
  )
}

interface DataItemProps {
  label: string
  value?: string | number | null
  unit?: string
  digits?: number
}

function DataItem({ label, value, unit, digits }: DataItemProps) {
  const hasValue =
    value !== null &&
    value !== undefined &&
    (typeof value !== "number" || Number.isFinite(value))

  const displayValue = !hasValue
    ? "--"
    : typeof value === "number" && digits !== undefined
      ? value.toFixed(digits)
      : value

  return (
    <div className="grid grid-cols-[7em_auto] items-baseline gap-x-3 whitespace-nowrap">
      <span className="text-base font-medium text-muted-foreground">
        {label}
      </span>

      <span className="flex items-baseline justify-end gap-1.5">
        <span className="font-mono text-xl leading-tight font-semibold text-primary tabular-nums">
          {displayValue}
        </span>

        {unit && (
          <span className="w-8 text-sm text-muted-foreground">{unit}</span>
        )}
      </span>
    </div>
  )
}

export function OperationOverview({
  compact = false,
  logo,
  ringNo,
  mode = "unknown",
  isExcavating,

  excavationStartTime,
  excavationEndTime,
  totalExcavationMinutes,
  actualExcavationMinutes,

  actualStroke,
  targetStroke,
  currentMileage,
  totalDistance,

  plcOnline,
  hasAlarm,
  sampledAt,
}: OperationOverviewProps) {
  return (
    <section
      className={cn(
        "w-full min-w-0 bg-card px-4 text-card-foreground",
        compact
          ? [
              "py-2",
              "[&_.text-base]:text-xs",
              "[&_.text-xl]:text-base",
              "[&_.text-5xl]:text-3xl",
              "[&_.text-5xl]:2xl:text-4xl",
              "[&_[class~='xl:px-12']]:xl:px-4",
              "[&_[class~='xl:px-8']]:xl:px-4",
              "[&_[class~='xl:min-w-40']]:xl:min-w-0",
            ]
          : "rounded-lg border border-border py-4"
      )}
    >
      <div
        className={`mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-3 sm:grid-cols-2 xl:items-stretch xl:gap-0 xl:divide-x xl:divide-border ${logo ? "xl:grid-cols-[120px_1fr_1.5fr_1fr_1.5fr_1.2fr]" : "xl:grid-cols-[1fr_1.5fr_1fr_1.5fr_1.2fr]"} ${compact ? "" : "xl:min-h-[120px]"}`}
      >
        {/* 品牌 */}
        {logo && (
          <div className="flex shrink-0 items-center justify-center xl:pr-6">
            {logo}
          </div>
        )}

        {/* 运行模式 */}
        <div className="flex shrink-0 items-center justify-center xl:px-6">
          <div className="grid w-full grid-cols-3 gap-1.5 xl:w-28 xl:grid-cols-1">
            <ModeIndicator
              label="拼装模式"
              active={mode === "erection"}
              color="yellow"
            />

            <ModeIndicator label="推进模式" active={mode === "excavation"} />

            <ModeIndicator label="正在掘进" active={isExcavating} />
          </div>
        </div>

        {/* 掘进时间 */}
        <div className="grid shrink-0 content-center gap-1.5 xl:px-12">
          <DataItem label="掘进开始时间" value={excavationStartTime} />

          <DataItem label="掘进结束时间" value={excavationEndTime} />

          <DataItem
            label="总挖掘时间"
            value={totalExcavationMinutes}
            unit="min"
          />

          <DataItem
            label="实际挖掘时间"
            value={actualExcavationMinutes}
            unit="min"
          />
        </div>

        {/* 当前环号 */}
        <div className="flex shrink-0 flex-col items-center justify-center gap-1 xl:min-w-40 xl:px-8">
          <span className="font-mono text-5xl leading-none font-bold text-primary tabular-nums 2xl:text-6xl">
            {ringNo ?? "--"}
          </span>

          <span className="text-sm font-medium tracking-widest text-muted-foreground">
            当前环号
          </span>

          <span className="text-xs tracking-wider text-muted-foreground">
            RING NO.
          </span>
        </div>

        {/* 行程及里程 */}
        <div className="grid shrink-0 content-center gap-1.5 xl:px-12">
          <DataItem
            label="实际行程"
            value={actualStroke}
            unit="mm"
            digits={0}
          />

          <DataItem
            label="管理行程"
            value={targetStroke}
            unit="mm"
            digits={0}
          />

          <DataItem
            label="前端里程"
            value={currentMileage}
            unit="m"
            digits={3}
          />

          <DataItem
            label="总掘进距离"
            value={totalDistance}
            unit="m"
            digits={3}
          />
        </div>

        {/* 通讯及报警 */}
        <div className="col-span-full flex shrink-0 flex-col items-center justify-center gap-2 xl:col-span-1 xl:pl-6">
          <div className="flex flex-row items-center justify-center gap-4 xl:flex-col xl:items-start xl:gap-2">
            <StatusIndicator
              label={
                plcOnline === undefined
                  ? "PLC 状态未知"
                  : plcOnline
                    ? "PLC 通讯正常"
                    : "PLC 通讯中断"
              }
              active={plcOnline !== undefined}
              color={plcOnline ? "green" : "red"}
            />

            <StatusIndicator
              label="盾构参数报警"
              active={hasAlarm}
              color="red"
            />
          </div>

          <div className="font-mono text-xs text-muted-foreground tabular-nums">
            {sampledAt ?? "--"}
          </div>
        </div>
      </div>
    </section>
  )
}
