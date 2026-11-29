import {
  clockwiseAngleDistance,
  getMidAngle,
  normalizeAngle,
} from "../../../utils/geometry"

import { sortCylindersByAngle } from "./cylinder-layout"

import type {
  CylinderLayout,
  ShieldLayoutConfig,
  ThrustZoneArcSegment,
  ResolvedThrustZoneLayout,
} from "../types"

/**
 * 单个油缸占用的圆周角度范围
 */
interface CylinderAngleRange {
  id: number
  startAngleDeg: number
  endAngleDeg: number
}

/**
 * 创建油缸与分区的映射
 */
export function createCylinderZoneMap(
  zones: ResolvedThrustZoneLayout[]
): Map<number, ResolvedThrustZoneLayout> {
  const result = new Map<
    number,
    ResolvedThrustZoneLayout
  >()

  for (const zone of zones) {
    for (const cylinderId of zone.cylinderIds) {
      result.set(cylinderId, zone)
    }
  }

  return result
}

/**
 * 计算单个油缸占用的圆周角度范围。
 *
 * 边界取当前油缸与前后油缸的中间位置。
 */
function getCylinderAngleRanges(
  cylinders: CylinderLayout[]
): CylinderAngleRange[] {
  const sorted = sortCylindersByAngle(cylinders)
  const count = sorted.length

  if (count === 0) return []

  if (count === 1) {
    const cylinder = sorted[0]!

    const angle = normalizeAngle(cylinder.angleDeg)

    return [
      {
        id: cylinder.id,
        startAngleDeg: angle - 180,
        endAngleDeg: angle + 180,
      },
    ]
  }

  return sorted.map((cylinder, index) => {
    const previous =
      sorted[(index - 1 + count) % count]!

    const next =
      sorted[(index + 1) % count]!

    const currentAngle = normalizeAngle(
      cylinder.angleDeg
    )

    const previousDistance = clockwiseAngleDistance(
      previous.angleDeg,
      currentAngle
    )

    const nextDistance = clockwiseAngleDistance(
      currentAngle,
      next.angleDeg
    )

    return {
      id: cylinder.id,

      startAngleDeg:
        currentAngle - previousDistance / 2,

      endAngleDeg:
        currentAngle + nextDistance / 2,
    }
  })
}

/**
 * 计算指定分区的所有圆弧。
 *
 * 连续油缸合并为一段圆弧；
 * 不连续油缸分别生成圆弧；
 * 自动合并跨越 0° 的首尾圆弧。
 */
export function getZoneArcSegments(
  cylinders: CylinderLayout[],
  cylinderIds: number[]
): ThrustZoneArcSegment[] {
  const ranges = getCylinderAngleRanges(cylinders)

  if (ranges.length === 0) return []

  const selectedIds = new Set(cylinderIds)

  const segments: ThrustZoneArcSegment[] = []

  let current: ThrustZoneArcSegment | null = null

  for (const range of ranges) {
    const isIncluded = selectedIds.has(range.id)

    if (!isIncluded) {
      if (current) {
        segments.push(current)
        current = null
      }

      continue
    }

    if (!current) {
      current = {
        startAngleDeg: range.startAngleDeg,
        endAngleDeg: range.endAngleDeg,
      }
    } else {
      current.endAngleDeg = range.endAngleDeg
    }
  }

  if (current) {
    segments.push(current)
  }

  // 合并跨越 0° 的分区
  if (
    segments.length > 1 &&
    selectedIds.has(ranges[0]!.id) &&
    selectedIds.has(ranges[ranges.length - 1]!.id)
  ) {
    const first = segments.shift()!
    const last = segments.pop()!

    segments.unshift({
      startAngleDeg: last.startAngleDeg,
      endAngleDeg: first.endAngleDeg + 360,
    })
  }

  return segments
}

/**
 * 获取分区中心角度。
 *
 * 如果分区包含多段不连续圆弧，
 * 取跨度最大的一段作为参数面板位置。
 */
export function getZoneCenterAngle(
  segments: ThrustZoneArcSegment[]
): number {
  if (segments.length === 0) return 0

  const largest = segments.reduce((result, item) => {
    const resultSweep =
      result.endAngleDeg - result.startAngleDeg

    const itemSweep =
      item.endAngleDeg - item.startAngleDeg

    return itemSweep > resultSweep ? item : result
  })

  if (
    largest.endAngleDeg - largest.startAngleDeg >= 360
  ) {
    return normalizeAngle(
      largest.startAngleDeg + 180
    )
  }

  return getMidAngle(
    largest.startAngleDeg,
    largest.endAngleDeg
  )
}

/**
 * 计算分区几何布局。
 *
 * 分区颜色已由 resolveShieldLayout 生成，
 * 此处只负责圆弧和中心角度计算。
 */
export function resolveThrustZones(
  layout: ShieldLayoutConfig
): ResolvedThrustZoneLayout[] {
  return layout.zones.map((zone) => {
    const segments = getZoneArcSegments(
      layout.cylinders,
      zone.cylinderIds
    )

    return {
      ...zone,

      segments,

      centerAngleDeg: getZoneCenterAngle(segments),
    }
  })
}

/**
 * 旋转整个油缸布局，使指定分区的中心
 * 对齐到目标角度。
 *
 * 0°   正上方
 * 90°  正右方
 * 180° 正下方
 * 270° 正左方
 */
export function alignZoneToAngle(
  cylinders: CylinderLayout[],
  cylinderIds: number[],
  targetAngleDeg = 0
): CylinderLayout[] {
  const segments = getZoneArcSegments(
    cylinders,
    cylinderIds
  )

  if (segments.length === 0) {
    return cylinders
  }

  const centerAngleDeg = getZoneCenterAngle(segments)

  const offset = targetAngleDeg - centerAngleDeg

  return cylinders.map((cylinder) => ({
    ...cylinder,

    angleDeg: normalizeAngle(
      cylinder.angleDeg + offset
    ),
  }))
}