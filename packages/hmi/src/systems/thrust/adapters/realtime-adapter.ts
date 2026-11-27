import type { TbmParameterValues } from "../../../types"

import { bindNumericParameters } from "../../../utils/parameter"

import {
  THRUST_PARAMETER_BINDINGS,
  THRUST_ZONE_PARAMETER_BINDINGS,
} from "../configs/parameter-bindings"

import type {
  ShieldLayoutConfig,
  ThrustRealtimeData,
  ThrustZoneRealtimeData,
  ThrustCylinderRealtimeData,
} from "../types"

/**
 * 将盾构机标准实时参数转换为推进系统 HMI 数据
 */
export function adaptThrustRealtimeData(
  values: TbmParameterValues | null | undefined,
  layout: ShieldLayoutConfig
): ThrustRealtimeData {
  // 1. 推进系统汇总参数
  const summary = bindNumericParameters(values, THRUST_PARAMETER_BINDINGS)

  // 2. 分区实时数据
  const zones: Record<string, ThrustZoneRealtimeData> = {}

  // 3. 油缸实时数据
  const cylinders: Record<number, ThrustCylinderRealtimeData> = {}

  // 建立油缸布局索引
  const cylinderMap = new Map(
    layout.cylinders.map((cylinder) => [cylinder.id, cylinder])
  )

  // 4. 遍历推进分区
  for (const zone of layout.zones) {
    const bindings = THRUST_ZONE_PARAMETER_BINDINGS[zone.code]

    const zoneData: ThrustZoneRealtimeData = bindings
      ? bindNumericParameters(values, bindings)
      : {}

    zones[zone.code] = zoneData

    // 获取当前分区带行程传感器的油缸
    const sensorCylinderIds = zone.cylinderIds.filter(
      (id) => cylinderMap.get(id)?.hasStrokeSensor
    )

    // 只有一个行程传感器时，
    // 才将分区行程绑定至对应油缸
    const strokeCylinderId =
      sensorCylinderIds.length === 1 ? sensorCylinderIds[0] : undefined

    for (const cylinderId of zone.cylinderIds) {
      cylinders[cylinderId] = {
        stroke:
          cylinderId === strokeCylinderId ? (zoneData.stroke ?? null) : null,
      }
    }
  }

  // 5. 返回 HMI 实时数据
  return {
    ...summary,
    zones,
    cylinders,
  }
}
