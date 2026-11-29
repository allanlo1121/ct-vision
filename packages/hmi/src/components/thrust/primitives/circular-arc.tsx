import { describeArc } from "../../../utils/geometry"

export type CircularArcProps = {
  cx: number
  cy: number
  radius: number

  startAngleDeg: number
  endAngleDeg: number

  stroke?: string
  strokeWidth?: number
  strokeLinecap?: "butt" | "round" | "square"

  opacity?: number
  selected?: boolean
  tooltip?: string

  onClick?: () => void
}

export function CircularArc({
  cx,
  cy,
  radius,
  startAngleDeg,
  endAngleDeg,
  stroke = "currentColor",
  strokeWidth = 4,
  strokeLinecap = "round",
  opacity = 1,
  selected = false,
  tooltip,
  onClick,
}: CircularArcProps) {
  const d = describeArc(cx, cy, radius, startAngleDeg, endAngleDeg)

  if (!d) return null

  return (
    <g
      opacity={opacity}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={tooltip}
      aria-pressed={onClick ? selected : undefined}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault()
          onClick()
        }
      }}
      className={onClick ? "cursor-pointer" : undefined}
    >
      {tooltip && <title>{tooltip}</title>}

      {/* 增大点击区域 */}
      {onClick && (
        <path
          d={d}
          fill="none"
          stroke="transparent"
          strokeWidth={Math.max(strokeWidth, 18)}
          pointerEvents="stroke"
        />
      )}

      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
      />
    </g>
  )
}
