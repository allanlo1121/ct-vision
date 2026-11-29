"use client"

import type { GuidancePoint } from "./types"

export interface GuidanceTargetProps {
  frontPoint?: GuidancePoint
  rearPoint?: GuidancePoint
  range?: number
  wingWidth?: number
  wingHeight?: number
  className?: string
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function normalize(x: number, y: number) {
  const length = Math.hypot(x, y)

  if (!length) {
    return { x: 0, y: -1 }
  }

  return {
    x: x / length,
    y: y / length,
  }
}

export function GuidanceTarget({
  frontPoint,
  rearPoint,
  range = 100,
  wingWidth = 26,
  wingHeight = 26,
  className,
}: GuidanceTargetProps) {
  const size = 320
  const cx = size / 2
  const cy = size / 2
  const radius = 148

  const safeFront = {
    x: clamp(frontPoint?.horizontal ?? 0, -range, range),
    y: clamp(frontPoint?.vertical ?? 0, -range, range),
  }

  const safeRear = {
    x: clamp(rearPoint?.horizontal ?? 0, -range, range),
    y: clamp(rearPoint?.vertical ?? 0, -range, range),
  }

  const scale = radius / range

  function toSvgPoint(point: { x: number; y: number }) {
    return {
      x: cx + point.x * scale,
      y: cy - point.y * scale,
    }
  }

  const frontSvg = toSvgPoint(safeFront)
  const rearSvg = toSvgPoint(safeRear)

  // 后点 -> 前点
  // 尾翼展开尺寸，SVG 坐标单位
  // const wingWidth = 26
  // const wingHeight = 26

  // 前点：机头
  const nose = frontSvg

  // 后点：机尾中心
  const tail = rearSvg

  // 水平方向展开
  const leftWing = {
    x: tail.x - wingWidth,
    y: tail.y,
  }

  const rightWing = {
    x: tail.x + wingWidth,
    y: tail.y,
  }

  // 垂直方向展开
  const topWing = {
    x: tail.x,
    y: tail.y - wingHeight,
  }

  const bottomWing = {
    x: tail.x,
    y: tail.y + wingHeight,
  }
  const faces = [
    {
      key: "top",
      points: [nose, topWing, tail],
      color: "#f87171",
    },
    {
      key: "right",
      points: [nose, rightWing, tail],
      color: "#ef4444",
    },
    {
      key: "bottom",
      points: [nose, bottomWing, tail],
      color: "#dc2626",
    },
    {
      key: "left",
      points: [nose, leftWing, tail],
      color: "#f05252",
    },
  ]
  const rings = [
    { value: 100, color: "var(--brand-100)" },
    { value: 80, color: "var(--brand-200)" },
    { value: 50, color: "var(--brand-300)" },
    { value: 30, color: "var(--brand-400)" },
  ]

  return (
    <div className={className}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* 背景 */}
        <rect width={size} height={size} fill="transparent" />

        {/* 同心圆 */}
        {rings.map(({ value, color }) => (
          <circle key={value} cx={cx} cy={cy} r={value * scale} fill={color} />
        ))}

        {/* 十字轴 */}
        <line
          x1={cx}
          y1={cy - radius}
          x2={cx}
          y2={cy + radius}
          stroke="var(--primary)"
          strokeOpacity={0.5}
          strokeWidth={1.5}
        />
        <line
          x1={cx - radius}
          y1={cy}
          x2={cx + radius}
          y2={cy}
          stroke="var(--primary)"
          strokeOpacity={0.5}
          strokeWidth={1.5}
        />

        {/* 50 标注 */}
        <text
          x={cx}
          y={cy - 50 * scale - 6}
          textAnchor="middle"
          fontSize="12"
          fill="var(--primary)"
        >
          50
        </text>
        <text
          x={cx + 50 * scale + 6}
          y={cy + 4}
          fontSize="12"
          fill="var(--primary)"
        >
          50
        </text>

        {/* 80 标注 */}
        <text
          x={cx}
          y={cy - 80 * scale - 6}
          textAnchor="middle"
          fontSize="12"
          fill="var(--primary)"
        >
          80
        </text>
        <text
          x={cx + 80 * scale + 6}
          y={cy + 4}
          fontSize="12"
          fill="var(--primary)"
        >
          80
        </text>

        {/* 纸飞机 */}
        <g>
          {/* 四个翼面 */}
          {faces.map((face) => (
            <polygon
              key={face.key}
              points={face.points.map(({ x, y }) => `${x},${y}`).join(" ")}
              fill={face.color}
              stroke="#991b1b"
              strokeWidth={1}
              strokeLinejoin="round"
            />
          ))}

          {/* 水平尾翼 */}
          <line
            x1={leftWing.x}
            y1={leftWing.y}
            x2={rightWing.x}
            y2={rightWing.y}
            stroke="#991b1b"
            strokeWidth={1.2}
          />

          {/* 垂直尾翼 */}
          <line
            x1={topWing.x}
            y1={topWing.y}
            x2={bottomWing.x}
            y2={bottomWing.y}
            stroke="#991b1b"
            strokeWidth={1.2}
          />

          {/* 盾构机中心轴线 */}
          <line
            x1={nose.x}
            y1={nose.y}
            x2={tail.x}
            y2={tail.y}
            stroke="#991b1b"
            strokeWidth={1.5}
          />

          {/* 前点 */}
          <circle cx={nose.x} cy={nose.y} r={2} fill="#991b1b" />

          {/* 后点 */}
          <circle cx={tail.x} cy={tail.y} r={2} fill="#991b1b" />
        </g>

        {/* 前后点小标记 */}
        <circle cx={frontSvg.x} cy={frontSvg.y} r={2.5} fill="#111827" />
        <circle cx={rearSvg.x} cy={rearSvg.y} r={2.5} fill="#111827" />
      </svg>
    </div>
  )
}
