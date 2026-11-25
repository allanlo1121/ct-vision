import type { ReactNode } from "react"

export type CylinderProps = {
  x: number
  y: number
  radius: number

  label?: string | number
  fill?: string
  stroke?: string
  strokeWidth?: number

  textColor?: string
  fontSize?: number

  selected?: boolean
  opacity?: number

  fillOpacity?: number

  tooltip?: string
  onClick?: () => void

  children?: ReactNode
}

export function Cylinder({
  x,
  y,
  radius,
  label,
  fill = "#94a3b8",
  fillOpacity = 1,
  stroke = "#64748b",
  strokeWidth = 2,
  textColor = "#ffffff",
  fontSize = 11,
  selected = false,
  opacity = 1,
  tooltip,
  onClick,
  children,
}: CylinderProps) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      opacity={opacity}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={tooltip ?? String(label ?? "")}
      aria-pressed={onClick ? selected : undefined}
      onKeyDown={(event) => {
        if (
          onClick &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault()
          onClick()
        }
      }}
      className={
        onClick
          ? "cursor-pointer select-none"
          : "select-none"
      }
    >
      {tooltip && <title>{tooltip}</title>}

      {/* 选中状态 */}
      {selected && (
        <circle
          r={radius + 4}
          fill="none"
          stroke={stroke}
          strokeWidth={2}
          strokeDasharray="3 2"
        />
      )}

      {/* 油缸主体 */}
      <circle
        r={radius}
        fill={fill}
        fillOpacity={fillOpacity}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />

      {/* 油缸编号 */}
      {label !== undefined && (
        <text
          x={0}
          y={0}
          fill={textColor}
          fontSize={fontSize}
          fontWeight={600}
          textAnchor="middle"
          dominantBaseline="central"
          pointerEvents="none"
        >
          {label}
        </text>
      )}

      {children}
    </g>
  )
}