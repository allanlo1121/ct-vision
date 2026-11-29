import type { ThrustCylinderConfig } from "../types"

export function createThrustCylinderConfigs(
  totalCylinders: number,
  strokeSensorCylinderIds: number[] = []
): ThrustCylinderConfig[] {
  if (!Number.isInteger(totalCylinders) || totalCylinders <= 0) {
    throw new Error("totalCylinders 必须为正整数")
  }

  // 校验行程传感器对应的油缸编号
  for (const id of strokeSensorCylinderIds) {
    if (!Number.isInteger(id) || id < 1 || id > totalCylinders) {
      throw new Error(`无效的行程传感器油缸编号: ${id}`)
    }
  }

  const sensorIds = new Set(strokeSensorCylinderIds)

  return Array.from({ length: totalCylinders }, (_, index) => {
    const id = index + 1

    return {
      id,
      hasStrokeSensor: sensorIds.has(id),
    }
  })
}