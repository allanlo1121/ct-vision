
// import { CYLINDER_STATUS_COLORS } from "../constants"
// import {
//   clockwiseAngleDistance,
//   getMidAngle,
//   normalizeAngle,
// } from "../../../utils/geometry"

// import type {
//   CylinderLayout,
//   CylinderStatus,
//   ShieldLayoutConfig,
//   ThrustZoneLayout,
//   ThrustZoneArcSegment,
//   ResolvedThrustZoneLayout,
// } from "../types"


// /**
//  * 获取油缸状态颜色
//  */
// export function getCylinderStatusColor(
//   status: CylinderStatus = "unknown"
// ): string {
//   return CYLINDER_STATUS_COLORS[status]
// }

// /**
//  * 自动生成均匀分布的油缸
//  *
//  * @param totalCylinders 油缸总数量
//  * @param startAngleDeg 起始角度
//  * @param strokeSensorCylinderIds 带行程传感器的油缸编号
//  */
// export function createCircularCylinderLayout(
//   totalCylinders: number,
//   strokeSensorCylinderIds: number[] = [],
//   startAngleDeg = 0
// ): CylinderLayout[] {
//   if (!Number.isInteger(totalCylinders) || totalCylinders <= 0) {
//     throw new Error("totalCylinders 必须为正整数")
//   }

//   const sensorIds = new Set(strokeSensorCylinderIds)

//   return Array.from({ length: totalCylinders }, (_, index) => ({
//     id: index + 1,

//     angleDeg: normalizeAngle(startAngleDeg + (index * 360) / totalCylinders),

//     hasStrokeSensor: sensorIds.has(index + 1),
//   }))
// }

// /**
//  * 创建油缸与分区的映射
//  *
//  * @param zones 分区布局数组
//  * @returns 油缸 ID 到分区布局的映射
//  */
// export function createCylinderZoneMap(
//   zones: ResolvedThrustZoneLayout[]
// ): Map<number, ResolvedThrustZoneLayout> {
//   const result = new Map<number, ResolvedThrustZoneLayout>()

//   for (const zone of zones) {
//     for (const cylinderId of zone.cylinderIds) {
//       result.set(cylinderId, zone)
//     }
//   }

//   return result
// }

// export function getZoneColor(zone: ThrustZoneLayout): string {
//   return zone.color
// }

// /**
//  * 按实际安装角度排序
//  */
// export function sortCylindersByAngle(
//   cylinders: CylinderLayout[]
// ): CylinderLayout[] {
//   return [...cylinders].sort(
//     (a, b) => normalizeAngle(a.angleDeg) - normalizeAngle(b.angleDeg)
//   )
// }

// /**
//  * 计算单个油缸占用的圆周角度范围。
//  *
//  * 边界取当前油缸与前后油缸的中间位置。
//  */
// function getCylinderAngleRanges(cylinders: CylinderLayout[]): {
//   id: number
//   startAngleDeg: number
//   endAngleDeg: number
// }[] {
//   const sorted = sortCylindersByAngle(cylinders)
//   const count = sorted.length

//   if (count === 0) return []

//   if (count === 1) {
//     const cylinder = sorted[0]!

//     const angle = normalizeAngle(cylinder.angleDeg)

//     return [
//       {
//         id: cylinder.id,
//         startAngleDeg: angle - 180,
//         endAngleDeg: angle + 180,
//       },
//     ]
//   }

//   return sorted.map((cylinder, index) => {
//     const previous = sorted[(index - 1 + count) % count]!

//     const next = sorted[(index + 1) % count]!

//     const currentAngle = normalizeAngle(cylinder.angleDeg)

//     const previousDistance = clockwiseAngleDistance(
//       previous.angleDeg,
//       currentAngle
//     )

//     const nextDistance = clockwiseAngleDistance(currentAngle, next.angleDeg)

//     return {
//       id: cylinder.id,

//       startAngleDeg: currentAngle - previousDistance / 2,

//       endAngleDeg: currentAngle + nextDistance / 2,
//     }
//   })
// }

// /**
//  * 计算指定分区的所有圆弧。
//  *
//  * 连续的油缸合并为一段圆弧；
//  * 不连续的油缸分别生成圆弧；
//  * 自动合并跨越 0° 的首尾圆弧。
//  */
// export function getZoneArcSegments(
//   cylinders: CylinderLayout[],
//   cylinderIds: number[]
// ): ThrustZoneArcSegment[] {
//   const ranges = getCylinderAngleRanges(cylinders)
//   const selectedIds = new Set(cylinderIds)

//   const segments: ThrustZoneArcSegment[] = []

//   let current: ThrustZoneArcSegment | null = null

//   for (const range of ranges) {
//     const isIncluded = selectedIds.has(range.id)

//     if (!isIncluded) {
//       if (current) {
//         segments.push(current)
//         current = null
//       }

//       continue
//     }

//     if (!current) {
//       current = {
//         startAngleDeg: range.startAngleDeg,
//         endAngleDeg: range.endAngleDeg,
//       }
//     } else {
//       current.endAngleDeg = range.endAngleDeg
//     }
//   }

//   if (current) {
//     segments.push(current)
//   }

//   // 合并跨越 0° 的分区
//   if (
//     segments.length > 1 &&
//     selectedIds.has(ranges[0]!.id) &&
//     selectedIds.has(ranges[ranges.length - 1]!.id)
//   ) {
//     const first = segments.shift()!
//     const last = segments.pop()!

//     segments.unshift({
//       startAngleDeg: last.startAngleDeg,
//       endAngleDeg: first.endAngleDeg + 360,
//     })
//   }

//   return segments
// }

// /**
//  * 获取分区中心角度。
//  *
//  * 如果分区包含多段不连续圆弧，
//  * 取跨度最大的一段作为参数面板位置。
//  */
// export function getZoneCenterAngle(segments: ThrustZoneArcSegment[]): number {
//   if (segments.length === 0) return 0

//   const largest = segments.reduce((result, item) => {
//     const resultSweep = result.endAngleDeg - result.startAngleDeg

//     const itemSweep = item.endAngleDeg - item.startAngleDeg

//     return itemSweep > resultSweep ? item : result
//   })

//   if (largest.endAngleDeg - largest.startAngleDeg >= 360) {
//     return normalizeAngle(largest.startAngleDeg + 180)
//   }

//   return getMidAngle(largest.startAngleDeg, largest.endAngleDeg)
// }

// /**
//  * 补全分区的渲染属性
//  */
// export function resolveThrustZones(
//   config: ShieldLayoutConfig
// ): ResolvedThrustZoneLayout[] {
//   return config.zones.map((zone, index) => {
//     const segments = getZoneArcSegments(config.cylinders, zone.cylinderIds)

//     return {
//       ...zone,

//       color: zone.color ?? getZoneColor(index),

//       segments,

//       centerAngleDeg: getZoneCenterAngle(segments),
//     }
//   })
// }

// /**
//  * 校验盾体布局配置
//  */
// export function validateShieldLayout(config: ShieldLayoutConfig): void {
//   const cylinderIds = new Set<number>()
//   const cylinderAngles = new Set<number>()
//   const assignedIds = new Set<number>()
//   const zoneCodes = new Set<string>()

//   const positive = (value: number) => Number.isFinite(value) && value > 0

//   if (
//     !positive(config.bodyRadius) ||
//     !positive(config.cylinderRadius) ||
//     !positive(config.distributionRadius)
//   ) {
//     throw new Error("盾体及油缸半径必须为正数")
//   }

//   for (const radius of [config.zoneArcRadius, config.zoneValuesRadius]) {
//     if (radius !== undefined && !positive(radius)) {
//       throw new Error("分区布局半径必须为正数")
//     }
//   }

//   if (config.cylinders.length === 0) {
//     throw new Error("至少需要配置一个推进油缸")
//   }

//   for (const cylinder of config.cylinders) {
//     if (!Number.isInteger(cylinder.id) || cylinder.id <= 0) {
//       throw new Error("油缸编号必须为正整数")
//     }

//     if (cylinderIds.has(cylinder.id)) {
//       throw new Error(`油缸编号重复: ${cylinder.id}`)
//     }

//     if (!Number.isFinite(cylinder.angleDeg)) {
//       throw new Error(`油缸角度无效: ${cylinder.id}`)
//     }

//     const angle = normalizeAngle(cylinder.angleDeg)

//     if (cylinderAngles.has(angle)) {
//       throw new Error(`油缸角度重复: ${angle}°`)
//     }

//     if (cylinder.radius !== undefined && !positive(cylinder.radius)) {
//       throw new Error(`油缸半径无效: ${cylinder.id}`)
//     }

//     if (
//       cylinder.distributionRadius !== undefined &&
//       !positive(cylinder.distributionRadius)
//     ) {
//       throw new Error(`油缸分布半径无效: ${cylinder.id}`)
//     }

//     cylinderIds.add(cylinder.id)
//     cylinderAngles.add(angle)
//   }

//   for (const zone of config.zones) {
//     if (!zone.code.trim()) {
//       throw new Error("分区编码不能为空")
//     }

//     if (zoneCodes.has(zone.code)) {
//       throw new Error(`分区编码重复: ${zone.code}`)
//     }

//     zoneCodes.add(zone.code)

//     if (zone.cylinderIds.length === 0) {
//       throw new Error(`分区不能为空: ${zone.code}`)
//     }

//     for (const id of zone.cylinderIds) {
//       if (!cylinderIds.has(id)) {
//         throw new Error(`分区 ${zone.code} 引用了不存在的油缸 ${id}`)
//       }

//       if (assignedIds.has(id)) {
//         throw new Error(`油缸 ${id} 被重复分配`)
//       }

//       assignedIds.add(id)
//     }
//   }
// }

// /**
//  * 旋转整个油缸布局，使指定分区的中心
//  * 对齐到目标角度。
//  *
//  * targetAngleDeg:
//  * 0   正上方
//  * 90  正右方
//  * 180 正下方
//  * 270 正左方
//  */



// export function alignZoneToAngle(
//   cylinders: CylinderLayout[],
//   cylinderIds: number[],
//   targetAngleDeg = 0
// ): CylinderLayout[] {
//   const segments = getZoneArcSegments(cylinders, cylinderIds)

//   if (segments.length === 0) {
//     return cylinders
//   }

//   const centerAngleDeg = getZoneCenterAngle(segments)

//   const offset = targetAngleDeg - centerAngleDeg

//   return cylinders.map((cylinder) => ({
//     ...cylinder,
//     angleDeg: normalizeAngle(cylinder.angleDeg + offset),
//   }))
// }
