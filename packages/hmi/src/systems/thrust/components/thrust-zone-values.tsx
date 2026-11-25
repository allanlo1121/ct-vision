import { ParameterValue } from "../../../primitives/parameter-value"

import { polarToCartesian } from "../../../utils/geometry"

import type { ResolvedThrustZoneLayout, ThrustZoneRealtimeData } from "../type/thrust-zone.types"

export type ThrustZoneValuesProps = {
  cx: number
  cy: number

  radius: number

  zone: ResolvedThrustZoneLayout
  data?: ThrustZoneRealtimeData

  selected?: boolean
  dimmed?: boolean

  onClick?: (zoneCode: string) => void
}

export function ThrustZoneValues({
  cx,
  cy,
  radius,

  zone,
  data,

  selected = false,
  dimmed = false,

  onClick,
}: ThrustZoneValuesProps) {
  const position = zone.labelPosition
    ? {
        x: cx + zone.labelPosition.x,
        y: cy + zone.labelPosition.y,
      }
    : polarToCartesian(cx, cy, radius, zone.centerAngleDeg)

  const width = 96
  const height = 60

  const handleClick = () => onClick?.(zone.code)

  return (
    <g
      transform={`translate(${position.x}, ${position.y})`}
      opacity={dimmed ? 0.18 : 1}
      onClick={onClick ? handleClick : undefined}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={`${zone.name}推进参数`}
      aria-pressed={onClick ? selected : undefined}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault()
          handleClick()
        }
      }}
      className={onClick ? "cursor-pointer select-none" : "select-none"}
    >
      {/* 参数面板背景 */}
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={6}
        stroke={zone.color}
        strokeOpacity={selected ? 1 : 0.45}
        strokeWidth={selected ? 2 : 1}
        className="fill-background"
      />

      {/* 分区标题 */}
      {/* <text
        x={0}
        y={-28}
        textAnchor="middle"
        fontSize={12}
        fontWeight={600}
        fill={zone.color}
      >
        {zone.name} · {zone.cylinderIds.length}缸
      </text> */}

      {/* 分隔线 */}
      {/* <line
        x1={-width / 2 + 8}
        x2={width / 2 - 8}
        y1={-20}
        y2={-20}
        className="stroke-border"
      /> */}

      <ParameterValue
        x={-width / 2 + 8}
        y={-10}
        label="行程"
        value={data?.stroke}
        digits={0}
        unit="mm"
        align="start"
        layout="horizontal"
        labelFontSize={10}
        valueFontSize={12}
        unitFontSize={9}
      />

      <ParameterValue
        x={-width / 2 + 8}
        y={5}
        label="压力"
        value={data?.pressure}
        digits={1}
        unit="MPa"
        align="start"
        layout="horizontal"
        labelFontSize={10}
        valueFontSize={12}
        unitFontSize={9}
      />

      <ParameterValue
        x={-width / 2 + 8}
        y={20}
        label="速度"
        value={data?.speed}
        digits={1}
        unit="mm/min"
        align="start"
        layout="horizontal"
        labelFontSize={10}
        valueFontSize={12}
        unitFontSize={9}
      />
    </g>
  )
}
