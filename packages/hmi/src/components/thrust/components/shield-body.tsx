import type { ReactNode } from "react"

export type ShieldBodyProps = {
  cx: number
  cy: number
  radius: number

  showCrosshair?: boolean
  showInnerCircle?: boolean

  children?: ReactNode
}

export function ShieldBody({
  cx,
  cy,
  radius,

  showCrosshair = true,
  showInnerCircle = true,

  children,
}: ShieldBodyProps) {
  const innerRadius = radius * 0.78

  return (
    <g>
      {/* 盾体主体 */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        strokeWidth={2}
        className="fill-hmi-value/40 stroke-hmi-border"
      />

      {/* 内部参考圆 */}
      {showInnerCircle && (
        <circle
          cx={cx}
          cy={cy}
          r={innerRadius}
          fill="none"
          strokeWidth={1}
          strokeDasharray="4 6"
          className="stroke-hmi-border"
        />
      )}

      {/* 水平、垂直中心线 */}
      {showCrosshair && (
        <g
          strokeWidth={1}
          strokeDasharray="5 5"
          className="stroke-hmi-border/60"
        >
          <line
            x1={cx - innerRadius}
            y1={cy}
            x2={cx + innerRadius}
            y2={cy}
          />

          <line
            x1={cx}
            y1={cy - innerRadius}
            x2={cx}
            y2={cy + innerRadius}
          />
        </g>
      )}

      {children}
    </g>
  )
}