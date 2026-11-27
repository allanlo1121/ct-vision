import { Gauge } from "lucide-react"

import {
  RadialGauge,
  type RadialGaugePoint,
} from "../radial-gauge"

export interface ChamberPressurePanelProps {
  topPressure?: number | null
  leftPressure?: number | null
  rightPressure?: number | null
  bottomLeftPressure?: number | null
  bottomRightPressure?: number | null

  // 支持不同盾构机自定义测点
  points?: RadialGaugePoint[]
}

export function ChamberPressurePanel({
  topPressure,
  leftPressure,
  rightPressure,
  bottomLeftPressure,
  bottomRightPressure,
  points,
}: ChamberPressurePanelProps) {
  const defaultPoints: RadialGaugePoint[] = [
    {
      key: "top",
      label: "顶部",
      angle: 0,
      value: topPressure,
    },
    {
      key: "right",
      label: "右侧",
      angle: 90,
      value: rightPressure,
    },
    {
      key: "bottom-right",
      label: "右下",
      angle: 145,
      value: bottomRightPressure,
    },
    {
      key: "bottom-left",
      label: "左下",
      angle: 215,
      value: bottomLeftPressure,
    },
    {
      key: "left",
      label: "左侧",
      angle: 270,
      value: leftPressure,
    },
  ]

  return (
    <RadialGauge
      title="土仓土压"
      subtitle="CHAMBER PRESSURE"
      icon={<Gauge className="size-5 text-primary" />}
      centerLabel="土压"
      unit="bar"
      digits={2}
      pointWidth={76}
      points={points ?? defaultPoints}
    />
  )
}