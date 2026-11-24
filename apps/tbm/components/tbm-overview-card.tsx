
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { Card, CardContent } from "@workspace/ui/components/card"
import { Badge } from "@workspace/ui/components/badge"
import { cn } from "@workspace/ui/lib/utils"
import { TbmPhaseType } from "@workspace/tbm-core/assignment"

export interface TbmOverviewCardProps {
    tbmCode: string
    projectName: string
    tunnelName: string
    status: TbmPhaseType
    currentRing: number | null
    todayRings: number
    sampledAt: Date | null
    className?: string
}



const statusConfig = {
    excavation: {
        label: "掘进",
        className: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
    },
    segment_erection: {
        label: "拼装",
        className: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
    },
    waiting: {
        label: "等待",
        className: "bg-muted text-muted-foreground",
    },
    stopped: {
        label: "停机",
        className: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400",
    },
    fault: {
        label: "故障",
        className: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400",
    },
    cutter_change: {
        label: "换刀",
        className: "bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400",
    },
    maintenance: {
        label: "维护",
        className: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-400",
    },
    unknown: {
        label: "未知",
        className: "bg-muted text-muted-foreground",
    },
} as const

export function TbmOverviewCard({
    tbmCode,
    projectName,
    tunnelName,
    status,
    currentRing,
    todayRings,
    sampledAt,
    className,
}: TbmOverviewCardProps) {
    const statusItem = statusConfig[status]

    return (
        <Link
            href={`/${encodeURIComponent(tbmCode)}`}
            className="block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
            <Card
                className={cn(
                    "h-full gap-0 rounded-xl border p-0 shadow-none transition-colors",
                    "hover:border-primary/40 hover:bg-accent/20",
                    className
                )}
            >
                <CardContent className="flex h-full flex-col p-3 md:p-4">
                    {/* 设备信息 */}
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                            <h3 className="truncate text-sm font-medium">
                                {tbmCode.toUpperCase()}
                            </h3>

                            <p className="truncate text-xs text-muted-foreground">
                                {projectName} · {tunnelName}
                            </p>
                        </div>

                        <Badge
                            variant="secondary"
                            className={cn(
                                "shrink-0 rounded-full border-0 px-2 py-0.5 text-xs font-normal",
                                statusItem.className
                            )}
                        >
                            {statusItem.label}
                        </Badge>
                    </div>

                    {/* 分隔线 */}
                    <div className="my-4 border-t" />

                    {/* 施工指标 */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">
                                当前环号
                            </p>
                            <p className="text-2xl font-semibold tracking-tight tabular-nums">
                                {currentRing ?? "—"}
                            </p>
                        </div>

                        <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">
                                今日完成
                            </p>
                            <p className="text-2xl font-semibold tracking-tight tabular-nums">
                                {todayRings}
                                <span className="ml-1 text-base font-medium">环</span>
                            </p>
                        </div>
                    </div>

                    {/* 进入工作台 */}
                    <div className="mt-3 flex items-center justify-end gap-1 text-xs text-muted-foreground">
                        <span>进入工作台</span>
                        <ChevronRight className="size-3.5" />
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
