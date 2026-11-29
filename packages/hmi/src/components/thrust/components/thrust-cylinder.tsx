import { Cylinder } from "../primitives/cylinder"

import { polarToCartesian } from "../../../utils/geometry"

import { CYLINDER_STATUS_LABELS } from "../constants"

import { getCylinderStatusColor } from "../lib/colors"

import type { CylinderLayout, ThrustCylinderRealtimeData } from "../types"

export type ThrustCylinderProps = {
  cx: number
  cy: number

  layout: CylinderLayout

  defaultRadius: number
  distributionRadius: number

  data?: ThrustCylinderRealtimeData

  zoneCode?: string
  zoneColor?: string

  selected?: boolean
  dimmed?: boolean

  hasStrokeSensor: boolean

  onClick?: (cylinderId: number) => void
}

export function ThrustCylinder({
  cx,
  cy,

  layout,

  defaultRadius,
  distributionRadius,

  data,

  zoneCode,
  zoneColor = "#64748b",

  selected = false,
  dimmed = false,

  hasStrokeSensor = false,
  onClick,
}: ThrustCylinderProps) {
  const position = polarToCartesian(
    cx,
    cy,
    layout.distributionRadius ?? distributionRadius,
    layout.angleDeg
  )

  const radius = layout.radius ?? defaultRadius
  const status = data?.status ?? "unknown"

  const formatValue = (value: number | null | undefined, digits: number) =>
    typeof value === "number" && Number.isFinite(value)
      ? value.toFixed(digits)
      : "--"

  const tooltip = [
    `${layout.id}# 推进油缸`,
    `分区: ${zoneCode ?? "未分区"}`,
    `状态: ${CYLINDER_STATUS_LABELS[status]}`,
    `行程: ${formatValue(data?.stroke, 0)} mm`,
    `压力: ${formatValue(data?.pressure, 1)} MPa`,
    `速度: ${formatValue(data?.speed, 1)} mm/min`,
  ].join("\n")

  return (
    <Cylinder
      x={position.x}
      y={position.y}
      radius={radius}
      label={layout.id}
      fill={getCylinderStatusColor(status)}
      fillOpacity={hasStrokeSensor ? 1 : 0.22}
      textColor={hasStrokeSensor ? "#ffffff" : "currentColor"}
      stroke={zoneColor}
      strokeWidth={2.5}
      fontSize={radius * 0.9}
      selected={selected}
      opacity={dimmed ? 0.2 : 1}
      tooltip={tooltip}
      onClick={onClick ? () => onClick(layout.id) : undefined}
    />
  )
}
