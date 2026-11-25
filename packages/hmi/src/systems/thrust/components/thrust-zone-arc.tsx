import {
  CircularArc,
} from "../../../primitives/circular-arc"

import {
  polarToCartesian,
} from "../../../utils/geometry"

import type {
  ResolvedThrustZoneLayout,
} from "../type/thrust-zone.types"

export type ThrustZoneArcProps = {
  cx: number
  cy: number
  radius: number

  zone: ResolvedThrustZoneLayout

  selected?: boolean
  dimmed?: boolean

  gapDeg?: number

  onClick?: (zoneCode: string) => void
}

export function ThrustZoneArc({
  cx,
  cy,
  radius,

  zone,

  selected = false,
  dimmed = false,

  gapDeg = 2,

  onClick,
}: ThrustZoneArcProps) {
  return (
    <g opacity={dimmed ? 0.18 : 1}>
      {zone.segments.map((segment, index) => {
        const sweep =
          segment.endAngleDeg -
          segment.startAngleDeg

        const gap =
          sweep >= 360
            ? 0
            : Math.min(
                Math.max(gapDeg, 0),
                sweep / 3
              )

        const startAngleDeg =
          segment.startAngleDeg + gap / 2

        const endAngleDeg =
          segment.endAngleDeg - gap / 2

        const centerAngleDeg =
          (startAngleDeg + endAngleDeg) / 2

        const labelPosition = polarToCartesian(
          cx,
          cy,
          radius + 16,
          centerAngleDeg
        )

        return (
          <g key={`${zone.code}-${index}`}>
            <CircularArc
              cx={cx}
              cy={cy}
              radius={radius}
              startAngleDeg={startAngleDeg}
              endAngleDeg={endAngleDeg}
              stroke={zone.color}
              strokeWidth={selected ? 10 : 6}
              selected={selected}
              tooltip={`${zone.name}: ${zone.cylinderIds.join(", ")}`}
              onClick={
                onClick
                  ? () => onClick(zone.code)
                  : undefined
              }
            />

            <text
              x={labelPosition.x}
              y={labelPosition.y}
              fontSize={13}
              fontWeight={600}
              textAnchor="middle"
              dominantBaseline="central"
              fill={zone.color}
              pointerEvents="none"
            >
              {zone.name}
            </text>
          </g>
        )
      })}
    </g>
  )
}