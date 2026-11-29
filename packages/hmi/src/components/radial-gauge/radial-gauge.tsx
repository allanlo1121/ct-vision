import type { ReactNode } from "react"

import { ParameterPanelShell } from "../parameter-panel"

export type RadialGaugeSeverity = "normal" | "warning" | "alarm"

export interface RadialGaugePoint {
  key: string

  // 角度：顶部为 0°，顺时针增加
  angle: number

  value?: number | null

  label?: string

  severity?: RadialGaugeSeverity
}

export interface RadialGaugeProps {
  title: string
  subtitle?: string
  icon?: ReactNode

  centerLabel: string
  unit?: string

  digits?: number

  points: RadialGaugePoint[]

  radius?: number

  pointWidth?: number
  pointHeight?: number

  showInnerCircle?: boolean
  showCrosshair?: boolean
  showPointLabel?: boolean
}

const severityStyles = {
  normal: {
    rect: "fill-hmi-value stroke-hmi-border",
    text: "fill-hmi-value-foreground",
  },

  warning: {
    rect: "fill-yellow-100 stroke-yellow-500 dark:fill-yellow-950 dark:stroke-yellow-600",
    text: "fill-yellow-700 dark:fill-yellow-400",
  },

  alarm: {
    rect: "fill-red-100 stroke-red-500 dark:fill-red-950 dark:stroke-red-600",
    text: "fill-red-700 dark:fill-red-400",
  },
} as const

export function RadialGauge({
  title,
  subtitle,
  icon,

  centerLabel,
  unit,

  digits = 0,

  points,

  radius = 90,

  pointWidth = 76,
  pointHeight = 40,

  showInnerCircle = true,
  showCrosshair = true,
  showPointLabel = false,
}: RadialGaugeProps) {
  const padding = 12

  const labelHeight = showPointLabel ? 14 : 0

  const cx = radius + pointWidth / 2 + padding

  const cy = radius + pointHeight / 2 + padding + labelHeight

  const width = cx * 2
  const height = cy * 2

  return (
    <ParameterPanelShell title={title} subtitle={subtitle} icon={icon}>
      <div className="flex h-full min-h-0 min-w-0 items-center justify-center p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="xMidYMid meet"
          className="block h-full min-h-0 w-full min-w-0 select-none"
          role="img"
          aria-label={title}
        >
          {/* 外部参考圆 */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            strokeWidth={1.5}
            className="fill-hmi-value stroke-hmi-border"
          />

          {/* 内部参考圆 */}
          {showInnerCircle && (
            <circle
              cx={cx}
              cy={cy}
              r={radius * 0.75}
              fill="none"
              strokeWidth={1}
              strokeDasharray="4 5"
              className="stroke-hmi-border"
            />
          )}

          {/* 十字参考线 */}
          {showCrosshair && (
            <g
              strokeWidth={1}
              strokeDasharray="5 4"
              className="stroke-hmi-border"
            >
              <line x1={cx - radius} y1={cy} x2={cx + radius} y2={cy} />

              <line x1={cx} y1={cy - radius} x2={cx} y2={cy + radius} />
            </g>
          )}

          {/* 中心说明区域背景 */}
          <rect
            x={cx - 34}
            y={cy - 27}
            width={68}
            height={54}
            rx={6}
            className="fill-hmi-value"
          />

          {/* 中心名称 */}
          <text
            x={cx}
            y={unit ? cy - 4 : cy}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={18}
            fontWeight={600}
            className="fill-hmi-label-foreground"
          >
            {centerLabel}
          </text>

          {/* 中心单位 */}
          {unit && (
            <text
              x={cx}
              y={cy + 16}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={14}
              className="fill-hmi-unit-foreground"
            >
              {unit}
            </text>
          )}

          {/* 环形测点 */}
          {points.map((point) => {
            const rad = ((point.angle - 90) * Math.PI) / 180

            const x = cx + radius * Math.cos(rad)
            const y = cy + radius * Math.sin(rad)

            const style = severityStyles[point.severity ?? "normal"]

            const displayValue =
              typeof point.value === "number" && Number.isFinite(point.value)
                ? point.value.toFixed(digits)
                : "--"

            return (
              <g key={point.key}>
                <title>
                  {point.label ?? point.key}: {displayValue} {unit}
                </title>

                {/* 测点背景及边框 */}
                <rect
                  x={x - pointWidth / 2}
                  y={y - pointHeight / 2}
                  width={pointWidth}
                  height={pointHeight}
                  rx={5}
                  strokeWidth={1}
                  className={style.rect}
                />

                {/* 测点数值 */}
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={22}
                  fontWeight={600}
                  className={`font-mono tabular-nums ${style.text}`}
                >
                  {displayValue}
                </text>

                {/* 测点名称 */}
                {showPointLabel && point.label && (
                  <text
                    x={x}
                    y={y + pointHeight / 2 + 11}
                    textAnchor="middle"
                    fontSize={10}
                    className="fill-hmi-label-foreground"
                  >
                    {point.label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
    </ParameterPanelShell>
  )
}
