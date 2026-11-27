import type { ReactNode } from "react"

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
    fill: "#3b82f6",
    fillOpacity: 0.08,
    stroke: "#3b82f6",
    strokeOpacity: 0.4,
    text: "fill-primary",
  },
  warning: {
    fill: "#eab308",
    fillOpacity: 0.12,
    stroke: "#eab308",
    strokeOpacity: 0.6,
    text: "fill-yellow-600 dark:fill-yellow-400",
  },
  alarm: {
    fill: "#ef4444",
    fillOpacity: 0.12,
    stroke: "#ef4444",
    strokeOpacity: 0.6,
    text: "fill-red-600 dark:fill-red-400",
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
  const cx = radius + pointWidth / 2 + 12
  const cy = radius + pointHeight / 2 + 12

  const width = cx * 2
  const height = cy * 2

  return (
    <section className="flex w-full min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
      {/* 标题区域 */}
      <header className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
        {icon}

        <h3 className="text-base font-semibold xl:text-lg">{title}</h3>

        {subtitle && (
          <span className="ml-auto text-xs tracking-wider text-muted-foreground">
            {subtitle}
          </span>
        )}
      </header>

      {/* 环形测点区域 */}
      <div className="flex min-w-0 flex-1 items-center justify-center p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full max-w-[320px]"
          role="img"
          aria-label={title}
        >
          {/* 外部参考圆 */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="#3b82f6"
            fillOpacity={0.04}
            strokeWidth={1.5}
            className="stroke-border"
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
              className="stroke-border"
            />
          )}

          {/* 十字参考线 */}
          {showCrosshair && (
            <g
              strokeWidth={1}
              strokeDasharray="5 4"
              className="stroke-muted-foreground/30"
            >
              <line x1={cx - radius} y1={cy} x2={cx + radius} y2={cy} />

              <line x1={cx} y1={cy - radius} x2={cx} y2={cy + radius} />
            </g>
          )}

          {/* 中心说明区域 */}
          <rect
            x={cx - 34}
            y={cy - 27}
            width={68}
            height={54}
            rx={6}
            className="fill-card"
          />

          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fontSize={18}
            fontWeight={600}
            className="fill-foreground"
          >
            {centerLabel}
          </text>

          {unit && (
            <text
              x={cx}
              y={cy + 16}
              textAnchor="middle"
              fontSize={14}
              className="fill-muted-foreground"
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

                {/* 背景 */}
                <rect
                  x={x - pointWidth / 2}
                  y={y - pointHeight / 2}
                  width={pointWidth}
                  height={pointHeight}
                  rx={5}
                  className="fill-card"
                />

                {/* 状态颜色 */}
                <rect
                  x={x - pointWidth / 2}
                  y={y - pointHeight / 2}
                  width={pointWidth}
                  height={pointHeight}
                  rx={5}
                  fill={style.fill}
                  fillOpacity={style.fillOpacity}
                  stroke={style.stroke}
                  strokeOpacity={style.strokeOpacity}
                  strokeWidth={1}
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
                    className="fill-muted-foreground"
                  >
                    {point.label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
    </section>
  )
}
