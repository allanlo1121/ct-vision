import type {
  ShieldLayoutConfig,
  ThrustRealtimeData,
  ThrustZoneRealtimeData,
  ThrustCylinderRealtimeData,
} from "../type/thrust-zone.types"

function random(min: number, max: number, digits = 1) {
  return Number(
    (min + Math.random() * (max - min)).toFixed(digits)
  )
}

export function createMockThrustData(
  layout: ShieldLayoutConfig
): ThrustRealtimeData {
  const zones: Record<string, ThrustZoneRealtimeData> = {}

  const cylinders: Record<number, ThrustCylinderRealtimeData> = {}

  for (const zone of layout.zones) {
    zones[zone.code] = {
      stroke: random(1500, 1550, 0),
      pressure: random(17, 20),
      speed: random(32, 38),
    }
  }

  for (const cylinder of layout.cylinders) {
    const zone = layout.zones.find((zone) =>
      zone.cylinderIds.includes(cylinder.id)
    )

    const zoneData = zone ? zones[zone.code] : undefined

    cylinders[cylinder.id] = {
      status: "running",

      // 只有带行程传感器的油缸才有行程数据
      stroke: cylinder.hasStrokeSensor
        ? zoneData?.stroke ?? null
        : null,
    }
  }

  return {
    totalThrust: random(28000, 30000, 0),
    averageSpeed: random(32, 38),
    penetration: random(10, 15),
    cutterheadRpm: random(2, 3.5),

    cylinders,
    zones,
  }
}