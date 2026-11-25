import type { TbmAssignmentContext } from "@workspace/tbm-core/assignment"
import type { RingPhaseSummary } from "@/lib/ring-phase/schema"
import { TbmOverviewCard } from "@/components/tbm-overview-card"
import type { TbmOverviewCardProps } from "@/components/tbm-overview-card"

interface AssignmentListProps {
    items: {
        assignment: TbmAssignmentContext
        summary: RingPhaseSummary | null
        now: Date
    }[]
}



export default function AssignmentList({
    items,
}: AssignmentListProps) {
    return (
        <div className="px-4 py-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {items.map(({ assignment, summary, now }) => (
                <TbmOverviewCard
                    key={assignment.id}
                    {...toTbmOverviewCardProps(assignment, summary, now)}
                />
            ))}
        </div>
    )
}

export function toTbmOverviewCardProps(
    assignment: TbmAssignmentContext,
    summary: RingPhaseSummary | null,
    now: Date
): TbmOverviewCardProps {
      const startedAt = summary?.started_at
    ? new Date(summary.started_at)
    : null

    return {
        tbmCode: assignment.tbm.code,
        projectName: assignment.project.name,
        tunnelName: assignment.tunnel.name,

        status: summary?.current_phase ?? null,
        ringNo: summary?.ring_no ?? null,

        totalRings:
            assignment.tunnel.end_ring -
            assignment.tunnel.start_ring + 1,

        totalSeconds: startedAt
            ? Math.max(
                0,
                Math.floor(
                    (now.getTime() - startedAt.getTime()) / 1000
                )
            )
            : null,

        durations: {
            excavation: summary?.excavation?.duration_seconds ?? null,
            segmentErection:
                summary?.segment_erection?.duration_seconds ?? null,
            waiting: summary?.waiting?.duration_seconds ?? null,
            stopped: summary?.stopped?.duration_seconds ?? null,
            fault: summary?.fault?.duration_seconds ?? null,
            cutterChange:
                summary?.cutter_change?.duration_seconds ?? null,
            maintenance:
                summary?.maintenance?.duration_seconds ?? null,
        },

        startedAt: summary?.started_at
            ? new Date(summary.started_at)
            : null,

        // 必须使用真实的最新数据时间字段
        sampledAt: null,
    }
}