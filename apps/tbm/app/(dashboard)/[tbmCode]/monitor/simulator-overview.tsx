import { OperationOverview } from "@workspace/hmi/components/operation-overview"
import type { OperationOverviewProps } from "@workspace/hmi/components/operation-overview"

export function SimulatorOverview({
  data,
  demo,
}: {
  data?: OperationOverviewProps
  demo: boolean
}) {
  return (
    <section
      aria-label="运行概览"
      className="shrink-0 border-b border-border bg-card"
    >
      <div className="flex items-center justify-between px-4 pt-2">
        <h2 className="text-sm font-semibold">运行概览</h2>
        <span className="rounded-md bg-amber-500/10 px-2 py-1 text-xs text-amber-700 dark:text-amber-400">
          {demo ? "演示数据 · 非实时遥测" : "MQTT 遥测"}
        </span>
      </div>
      <OperationOverview compact {...data} />
    </section>
  )
}
