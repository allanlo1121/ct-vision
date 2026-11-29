import { normalizeAngle } from "../../../utils/geometry"

import type {
  ThrustCylinderConfig,
  CylinderLayout,
} from "../types"

/**
 * 根据油缸设备配置生成均匀分布的圆周布局
 *
 * @param cylinders 油缸设备配置
 * @param startAngleDeg 起始绘图角度
 */
export function resolveCylinderLayouts(
  cylinders: ThrustCylinderConfig[],
  startAngleDeg = 0
): CylinderLayout[] {
  const count = cylinders.length

  if (count === 0) return []

  const step = 360 / count

  return cylinders.map((cylinder, index) => ({
    ...cylinder,

    angleDeg: normalizeAngle(
      startAngleDeg + index * step
    ),
  }))
}

/**
 * 按油缸绘图角度排序
 */
export function sortCylindersByAngle(
  cylinders: CylinderLayout[]
): CylinderLayout[] {
  return [...cylinders].sort(
    (a, b) =>
      normalizeAngle(a.angleDeg) -
      normalizeAngle(b.angleDeg)
  )
}