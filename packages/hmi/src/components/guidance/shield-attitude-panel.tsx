import { Rotate3D } from "lucide-react"

import { ParameterMatrixPanel } from "../parameter-panel"

import type { ShieldAngle } from "./types"


export interface ShieldAttitudePanelProps {
  frontShield?: ShieldAngle
  rearShield?: ShieldAngle
}

export function ShieldAttitudePanel({
  frontShield,
  rearShield,
}: ShieldAttitudePanelProps) {
  return (
    <ParameterMatrixPanel
      title="姿态角"
      subtitle="SHIELD ATTITUDE"
      icon={<Rotate3D />}
      columns={[
        { key: "pitch", label: "俯仰角 (°)" },
        { key: "roll", label: "滚动角 (°)" },
      ]}
      rows={[
        {
          key: "front-shield",
          label: "前盾体",
          digits: 2,
          values: {
            pitch: frontShield?.pitch,
            roll: frontShield?.roll,
          },
        },
        {
          key: "rear-shield",
          label: "后盾体",
          digits: 2,
          values: {
            pitch: rearShield?.pitch,
            roll: rearShield?.roll,
          },
        },
      ]}
    />
  )
}