import { Cylinder } from "lucide-react"

import { ParameterListPanel } from "../parameter-panel"

export type ScrewConveyorRotationStatus =
  "stopped" | "forward" | "reverse" | "unknown"

export interface ScrewConveyorPanelProps {
  // 旋转状态
  rotationStatus?: ScrewConveyorRotationStatus

  // 转速 rpm
  rotationSpeed?: number | null

  // 总扭矩 kN·m
  totalTorque?: number | null

  // 前部土压 bar
  frontPressure?: number | null

  // 后部土压 bar
  rearPressure?: number | null

  // 回转压力 MPa
  rotationPressure?: number | null

  // 闸门1开度 %
  gate1Opening?: number | null

  // 闸门2开度 %
  gate2Opening?: number | null
}

const rotationStatusConfig = {
  stopped: {
    label: "停止",
    dot: "bg-muted-foreground",
    style: "bg-muted text-muted-foreground",
  },
  forward: {
    label: "正转",
    dot: "bg-green-500",
    style: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  reverse: {
    label: "反转",
    dot: "bg-amber-500",
    style: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  unknown: {
    label: "未知",
    dot: "bg-muted-foreground/40",
    style: "bg-muted text-muted-foreground",
  },
} as const

function RotationStatus({ status }: { status: ScrewConveyorRotationStatus }) {
  const config = rotationStatusConfig[status]

  return (
    <div
      className={`inline-flex min-w-20 items-center justify-center gap-2 rounded-md px-3 py-1 text-sm font-medium ${config.style} `}
    >
      <span className={`size-2.5 shrink-0 rounded-full ${config.dot}`} />

      {config.label}
    </div>
  )
}

export function ScrewConveyorPanel({
  rotationStatus = "unknown",
  rotationSpeed,
  totalTorque,
  frontPressure,
  rearPressure,
  rotationPressure,
  gate1Opening,
  gate2Opening,
}: ScrewConveyorPanelProps) {
  return (
    <ParameterListPanel
      title="螺旋机"
      subtitle="SCREW CONVEYOR"
      icon={<Cylinder />}
      labelWidth="46%"
      items={[
        {
          key: "rotation-status",
          label: "旋转状态",
          content: <RotationStatus status={rotationStatus} />,
        },
        {
          key: "rotation-speed",
          label: "转速",
          value: rotationSpeed,
          unit: "rpm",
          digits: 2,
        },
        {
          key: "total-torque",
          label: "总扭矩",
          value: totalTorque,
          unit: "kN·m",
          digits: 0,
        },
        {
          key: "front-pressure",
          label: "前部土压",
          value: frontPressure,
          unit: "bar",
          digits: 2,
        },
        {
          key: "rear-pressure",
          label: "后部土压",
          value: rearPressure,
          unit: "bar",
          digits: 2,
        },
        {
          key: "rotation-pressure",
          label: "回转压力",
          value: rotationPressure,
          unit: "MPa",
          digits: 1,
        },
        {
          key: "gate-1-opening",
          label: "闸门1开度",
          value: gate1Opening,
          unit: "%",
          digits: 0,
        },
        {
          key: "gate-2-opening",
          label: "闸门2开度",
          value: gate2Opening,
          unit: "%",
          digits: 0,
        },
      ]}
    />
  )
}
