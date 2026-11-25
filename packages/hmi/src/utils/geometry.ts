export type Point = {
  x: number
  y: number
}

export function normalizeAngle(angleDeg: number): number {
  return ((angleDeg % 360) + 360) % 360
}

export function degToRad(angleDeg: number): number {
  return (angleDeg * Math.PI) / 180
}

/**
 * 极坐标转 SVG 坐标
 *
 * 0°：正上方
 * 90°：正右方
 * 180°：正下方
 * 270°：正左方
 * 顺时针递增
 */
export function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number
): Point {
  const angle = degToRad(angleDeg)

  return {
    x: cx + radius * Math.sin(angle),
    y: cy - radius * Math.cos(angle),
  }
}

/**
 * 顺时针角度差
 */
export function clockwiseAngleDistance(
  startAngleDeg: number,
  endAngleDeg: number
): number {
  return normalizeAngle(endAngleDeg - startAngleDeg)
}

/**
 * 顺时针方向的中间角度
 */
export function getMidAngle(
  startAngleDeg: number,
  endAngleDeg: number
): number {
  return normalizeAngle(
    startAngleDeg +
      clockwiseAngleDistance(startAngleDeg, endAngleDeg) / 2
  )
}

/**
 * 生成 SVG 圆弧路径
 * 支持跨越 0° 和完整圆周
 */
export function describeArc(
  cx: number,
  cy: number,
  radius: number,
  startAngleDeg: number,
  endAngleDeg: number
): string {
  const rawSweep = endAngleDeg - startAngleDeg

  const sweep =
    Math.abs(rawSweep) >= 360
      ? 360
      : normalizeAngle(rawSweep)

  const start = polarToCartesian(
    cx,
    cy,
    radius,
    startAngleDeg
  )

  if (sweep === 0) return ""

  if (sweep === 360) {
    const middle = polarToCartesian(
      cx,
      cy,
      radius,
      startAngleDeg + 180
    )

    return [
      `M ${start.x} ${start.y}`,
      `A ${radius} ${radius} 0 0 1 ${middle.x} ${middle.y}`,
      `A ${radius} ${radius} 0 0 1 ${start.x} ${start.y}`,
    ].join(" ")
  }

  const end = polarToCartesian(
    cx,
    cy,
    radius,
    startAngleDeg + sweep
  )

  const largeArcFlag = sweep > 180 ? 1 : 0

  return [
    `M ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
  ].join(" ")
}