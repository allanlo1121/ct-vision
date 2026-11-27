import { Move } from "lucide-react"

import { RadialGauge } from "../radial-gauge"

export interface ArticulationPanelProps {
  topStroke?: number | null
  bottomStroke?: number | null
  leftStroke?: number | null
  rightStroke?: number | null
}

export function ArticulationPanel({
  topStroke,
  bottomStroke,
  leftStroke,
  rightStroke,
}: ArticulationPanelProps) {
  return (
    <RadialGauge
      title="铰接千斤顶"
      subtitle="ARTICULATION"
      icon={<Move className="size-5 text-primary" />}
      centerLabel="行程"
      unit="mm"
      digits={0}
      points={[
        {
          key: "top",
          label: "上",
          angle: 0,
          value: topStroke,
        },
        {
          key: "right",
          label: "右",
          angle: 90,
          value: rightStroke,
        },
        {
          key: "bottom",
          label: "下",
          angle: 180,
          value: bottomStroke,
        },
        {
          key: "left",
          label: "左",
          angle: 270,
          value: leftStroke,
        },
      ]}
    />
  )
}