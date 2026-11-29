

import {  normalizeAngle} from "../../../utils/geometry"
import type {  ShieldLayoutConfig} from "../types"




/**
 * 校验盾体布局配置
 */
export function validateShieldLayout(config: ShieldLayoutConfig): void {
  const cylinderIds = new Set<number>()
  const cylinderAngles = new Set<number>()
  const assignedIds = new Set<number>()
  const zoneCodes = new Set<string>()

  const positive = (value: number) => Number.isFinite(value) && value > 0

  if (
    !positive(config.bodyRadius) ||
    !positive(config.cylinderRadius) ||
    !positive(config.distributionRadius)
  ) {
    throw new Error("盾体及油缸半径必须为正数")
  }

  for (const radius of [config.zoneArcRadius, config.zoneValuesRadius]) {
    if (radius !== undefined && !positive(radius)) {
      throw new Error("分区布局半径必须为正数")
    }
  }

  if (config.cylinders.length === 0) {
    throw new Error("至少需要配置一个推进油缸")
  }

  for (const cylinder of config.cylinders) {
    if (!Number.isInteger(cylinder.id) || cylinder.id <= 0) {
      throw new Error("油缸编号必须为正整数")
    }

    if (cylinderIds.has(cylinder.id)) {
      throw new Error(`油缸编号重复: ${cylinder.id}`)
    }

    if (!Number.isFinite(cylinder.angleDeg)) {
      throw new Error(`油缸角度无效: ${cylinder.id}`)
    }

    const angle = normalizeAngle(cylinder.angleDeg)

    if (cylinderAngles.has(angle)) {
      throw new Error(`油缸角度重复: ${angle}°`)
    }

    if (cylinder.radius !== undefined && !positive(cylinder.radius)) {
      throw new Error(`油缸半径无效: ${cylinder.id}`)
    }

    if (
      cylinder.distributionRadius !== undefined &&
      !positive(cylinder.distributionRadius)
    ) {
      throw new Error(`油缸分布半径无效: ${cylinder.id}`)
    }

    cylinderIds.add(cylinder.id)
    cylinderAngles.add(angle)
  }

  for (const zone of config.zones) {
    if (!zone.code.trim()) {
      throw new Error("分区编码不能为空")
    }

    if (zoneCodes.has(zone.code)) {
      throw new Error(`分区编码重复: ${zone.code}`)
    }

    zoneCodes.add(zone.code)

    if (zone.cylinderIds.length === 0) {
      throw new Error(`分区不能为空: ${zone.code}`)
    }

    for (const id of zone.cylinderIds) {
      if (!cylinderIds.has(id)) {
        throw new Error(`分区 ${zone.code} 引用了不存在的油缸 ${id}`)
      }

      if (assignedIds.has(id)) {
        throw new Error(`油缸 ${id} 被重复分配`)
      }

      assignedIds.add(id)
    }
  }
}

