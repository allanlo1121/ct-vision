import { Disc3 } from "lucide-react"

import { ParameterListPanel } from "../parameter-panel"

export type CutterheadRotationStatus =
  | "stopped"
  | "left"
  | "right"
  | "unknown"

export interface CutterheadPanelProps {
  // 旋转状态
  rotationStatus?: CutterheadRotationStatus

  // 刀盘转速 rpm
  rotationSpeed?: number | null

  // 刀盘总扭矩 kN·m
  totalTorque?: number | null

  // 累计左转数 r
  totalLeftRevolutions?: number | null

  // 累计右转数 r
  totalRightRevolutions?: number | null

  // 仿形刀行程 mm
  copyCutterStroke?: number | null

  // 千斤顶上下行程差 mm
  verticalStrokeDifference?: number | null

  // 千斤顶左右行程差 mm
  horizontalStrokeDifference?: number | null
}

const rotationStatusConfig = {
  stopped: {
    label: "停止",
    dot: "bg-muted-foreground",
    style: "bg-muted text-muted-foreground",
  },
  left: {
    label: "左转",
    dot: "bg-green-500",
    style: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  right: {
    label: "右转",
    dot: "bg-green-500",
    style: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  unknown: {
    label: "未知",
    dot: "bg-muted-foreground/40",
    style: "bg-muted text-muted-foreground",
  },
} as const

function RotationStatus({
  status,
}: {
  status: CutterheadRotationStatus
}) {
  const config = rotationStatusConfig[status]

  return (
    <div
      className={`
        inline-flex min-w-20 items-center justify-center
        gap-2 rounded-md px-3 py-1
        text-sm font-medium
        ${config.style}
      `}
    >
      <span
        className={`size-2.5 shrink-0 rounded-full ${config.dot}`}
      />

      {config.label}
    </div>
  )
}

export function CutterheadPanel({
  rotationStatus = "unknown",
  rotationSpeed,
  totalTorque,
  totalLeftRevolutions,
  totalRightRevolutions,
  copyCutterStroke,
  verticalStrokeDifference,
  horizontalStrokeDifference,
}: CutterheadPanelProps) {
  return (
    <ParameterListPanel
      title="刀盘"
      subtitle="CUTTERHEAD"
      icon={<Disc3 />}
      labelWidth="52%"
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
          key: "total-left-revolutions",
          label: "累计左转数",
          value: totalLeftRevolutions,
          unit: "r",
          digits: 0,
        },
        {
          key: "total-right-revolutions",
          label: "累计右转数",
          value: totalRightRevolutions,
          unit: "r",
          digits: 0,
        },
        {
          key: "copy-cutter-stroke",
          label: "仿形刀行程",
          value: copyCutterStroke,
          unit: "mm",
          digits: 0,
        },
        {
          key: "vertical-stroke-difference",
          label: "千斤顶上下行程差",
          value: verticalStrokeDifference,
          unit: "mm",
          digits: 0,
        },
        {
          key: "horizontal-stroke-difference",
          label: "千斤顶左右行程差",
          value: horizontalStrokeDifference,
          unit: "mm",
          digits: 0,
        },
      ]}
    />
  )
}