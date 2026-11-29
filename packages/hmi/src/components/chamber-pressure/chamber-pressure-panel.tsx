import { Gauge } from "lucide-react"

import { RadialGauge, type RadialGaugePoint } from "../radial-gauge"

import { CHAMBER_PRESSURE_POSITIONS } from "./constants"

import type { ChamberPressureData, ChamberPressureConfig } from "./types"

export interface ChamberPressurePanelProps {
  config: ChamberPressureConfig
  data?: ChamberPressureData
}

export function ChamberPressurePanel({
  config,
  data,
}: ChamberPressurePanelProps) {
  const points: RadialGaugePoint[] = config.points.map(
    ({ position, label }) => {
      const definition = CHAMBER_PRESSURE_POSITIONS[position]

      return {
        key: `pressure-${position}`,
        label: label ?? definition.label,
        angle: definition.angle,
        value: data?.[position] ?? null,
      }
    }
  )

  return (
    <RadialGauge
      title="土仓土压"
      subtitle="CHAMBER PRESSURE"
      icon={<Gauge />}
      centerLabel="土压"
      unit="bar"
      digits={2}
      pointWidth={76}
      points={points}
    />
  )
}
