import {
  CYLINDER_STATUS_COLORS,
  DEFAULT_THRUST_ZONE_COLORS,
} from "../constants"

import type { CylinderStatus } from "../types"

/**
 * 获取油缸状态颜色
 */
export function getCylinderStatusColor(
  status: CylinderStatus = "unknown"
): string {
  return CYLINDER_STATUS_COLORS[status]
}

/**
 * 根据分区索引获取默认颜色
 */
export function getZoneColor(index: number): string {
  return DEFAULT_THRUST_ZONE_COLORS[
    index % DEFAULT_THRUST_ZONE_COLORS.length
  ]!
}