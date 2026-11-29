import { Droplets } from "lucide-react"

import { ParameterMatrixPanel } from "../parameter-panel"
import type { GroutingChannel } from "./types"

export interface SynchronousGroutingPanelProps {
  channels: GroutingChannel[]
  total?: number | null
}

export function SynchronousGroutingPanel({
  channels,
  total,
}: SynchronousGroutingPanelProps) {
  return (
    <ParameterMatrixPanel
      title="同步注浆"
      subtitle="SYNCHRONOUS GROUTING"
      icon={<Droplets />}
      columns={[
        ...channels.map((channel, index) => ({
          key: channel.key,
          label: channel.label ?? `No.${index + 1}`,
        })),
        {
          key: "total",
          label: "合计",
        },
      ]}
      rows={[
        {
          key: "pressure",
          label: "压力",
          unit: "MPa",
          digits: 2,
          values: Object.fromEntries(
            channels.map((channel) => [channel.key, channel.pressure])
          ),
        },
        {
          key: "ring-total",
          label: "环累计",
          unit: "m³",
          digits: 2,
          values: {
            ...Object.fromEntries(
              channels.map((channel) => [channel.key, channel.ringTotal])
            ),
            total,
          },
        },
      ]}
    />
  )
}
