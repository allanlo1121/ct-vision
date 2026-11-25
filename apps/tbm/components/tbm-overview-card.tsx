
import Link from "next/link"
import { ChevronRight, Clock3 } from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"
import { cn } from "@workspace/ui/lib/utils"

import type { TbmPhaseType } from "@workspace/tbm-core/assignment"

export interface TbmOverviewCardProps {
  tbmCode: string
  projectName: string
  tunnelName: string

  status: TbmPhaseType | null
  ringNo: number | null
  totalRings: number | null

  totalSeconds: number | null

  durations: {
    excavation: number | null
    segmentErection: number | null
    waiting: number | null
    stopped: number | null
    fault: number | null
    cutterChange: number | null
    maintenance: number | null
  }

  startedAt: Date | null
  sampledAt: Date | null

  className?: string
}

const PHASES = [
  {
    key: "excavation",
    label: "掘进",
    color: "bg-blue-500",
    dot: "bg-blue-500",
  },
  {
    key: "segmentErection",
    label: "拼装",
    color: "bg-emerald-500",
    dot: "bg-emerald-500",
  },
  {
    key: "waiting",
    label: "等待",
    color: "bg-amber-500",
    dot: "bg-amber-500",
  },
  {
    key: "stopped",
    label: "停机",
    color: "bg-slate-400",
    dot: "bg-slate-400",
  },
  {
    key: "fault",
    label: "故障",
    color: "bg-red-500",
    dot: "bg-red-500",
  },
  {
    key: "cutterChange",
    label: "换刀",
    color: "bg-violet-500",
    dot: "bg-violet-500",
  },
  {
    key: "maintenance",
    label: "维保",
    color: "bg-cyan-500",
    dot: "bg-cyan-500",
  },
] as const

type DurationKey = keyof TbmOverviewCardProps["durations"]

const STATUS_LABELS: Record<string, string> = {
  excavation: "掘进中",
  segment_erection: "拼装中",
  waiting: "等待中",
  stopped: "停机",
  fault: "故障",
  cutter_change: "换刀中",
  maintenance: "维保中",
  unknown: "未知",
}

function formatDuration(seconds: number | null): string {
  if (seconds == null || !Number.isFinite(seconds)) {
    return "--"
  }

  const minutes = Math.floor(Math.max(0, seconds) / 60)
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  if (hours > 0) {
    return `${hours}小时${remainingMinutes}分`
  }

  if (minutes > 0) {
    return `${minutes}分钟`
  }

  return `${Math.floor(Math.max(0, seconds))}秒`
}

function formatTime(date: Date | null) {
  if (!date) return "--:--"

  return new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Shanghai",
  }).format(date)
}

function getStatusVariant(status: TbmPhaseType | null) {
  switch (status) {
    case "excavation":
      return "default" as const

    case "segment_erection":
      return "secondary" as const

    case "fault":
      return "destructive" as const

    default:
      return "outline" as const
  }
}

export function TbmOverviewCard({
  tbmCode,
  projectName,
  tunnelName,
  status,
  ringNo,
  totalRings,
  totalSeconds,
  durations,
  startedAt,
  sampledAt,
  className,
}: TbmOverviewCardProps) {
  const phaseItems = PHASES.map((phase) => ({
    ...phase,
    seconds: durations[phase.key as DurationKey],
  }))

  const knownSeconds = phaseItems.reduce(
    (sum, phase) => sum + Math.max(0, phase.seconds ?? 0),
    0
  )

  const displayTotalSeconds = totalSeconds ?? knownSeconds

  const barTotal = knownSeconds

  const extraPhases = phaseItems.filter(
    (phase) =>
      !["excavation", "segmentErection", "waiting"].includes(
        phase.key
      ) &&
      phase.seconds != null &&
      phase.seconds > 0
  )

  return (
    <Link
      href={`/${encodeURIComponent(tbmCode)}`}
      className={cn(
        "group block rounded-xl border bg-card p-4 shadow-sm",
        "transition-colors hover:border-primary/40 hover:bg-accent/20",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {/* 顶部：设备身份 */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-primary">
              {tbmCode.toUpperCase()}
            </h3>

            <Badge variant={getStatusVariant(status)}>
              {status
                ? (STATUS_LABELS[status] ?? status)
                : "暂无状态"}
            </Badge>
          </div>

          <p className="truncate text-xs text-muted-foreground">
            {projectName} · {tunnelName}
          </p>
        </div>

        <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </div>

      <div className="my-4 border-t" />

      {/* 核心：最新环号和本环总用时 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">
            最新施工环
          </p>

          <div className="mt-1 flex flex-wrap items-baseline gap-1">
            <span className="text-3xl font-semibold tracking-tight tabular-nums text-primary">
              {ringNo ?? "--"}
            </span>

            <span className="text-xs text-muted-foreground">
              环
            </span>
          </div>

          <p className="mt-1 text-xs text-muted-foreground">
            总环数 {totalRings ?? "--"} 环
          </p>
        </div>

        <div className="min-w-0 text-right">
          <p className="text-xs text-muted-foreground">
            本环累计用时
          </p>

          <p className="mt-2 text-lg font-semibold tabular-nums tracking-tight">
            {formatDuration(
              totalSeconds == null && knownSeconds === 0
                ? null
                : displayTotalSeconds
            )}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            {status ? (STATUS_LABELS[status] ?? status) : "暂无状态"}
          </p>
        </div>
      </div>

      {/* 各施工阶段时长 */}
      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">
            本环阶段耗时
          </span>
          <span className="text-[11px] text-muted-foreground">
            时间分布
          </span>
        </div>

        {/* 阶段时长占比条 */}
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted">
          {barTotal > 0 &&
            phaseItems
              .filter(
                (phase) =>
                  phase.seconds != null && phase.seconds > 0
              )
              .map((phase) => (
                <div
                  key={phase.key}
                  className={cn(
                    "h-full min-w-0",
                    phase.color
                  )}
                  style={{
                    width: `${((phase.seconds ?? 0) / barTotal) * 100}%`,
                  }}
                  title={`${phase.label}：${formatDuration(phase.seconds)}`}
                />
              ))}
        </div>

        {/* 主要阶段 */}
        <div className="grid grid-cols-3 gap-2">
          {phaseItems.slice(0, 3).map((phase) => (
            <div key={phase.key} className="min-w-0 space-y-1">
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    phase.dot
                  )}
                />

                <span className="text-xs text-muted-foreground">
                  {phase.label}
                </span>
              </div>

              <p className="text-sm font-semibold tabular-nums">
                {formatDuration(phase.seconds)}
              </p>
            </div>
          ))}
        </div>

        {/* 其他非零阶段 */}
        {extraPhases.length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-t pt-2">
            {extraPhases.map((phase) => (
              <div
                key={phase.key}
                className="flex items-center gap-1.5 text-xs"
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    phase.dot
                  )}
                />
                <span className="text-muted-foreground">
                  {phase.label}
                </span>
                <span className="font-medium tabular-nums">
                  {formatDuration(phase.seconds)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 底部：时间信息 */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Clock3 className="size-3" />
          本环开始 {formatTime(startedAt)}
        </span>

        <span>
          数据截至 {formatTime(sampledAt)}
        </span>
      </div>
    </Link>
  )
}
