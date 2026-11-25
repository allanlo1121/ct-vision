import type {
  ShieldLayoutConfig,
  ThrustZoneLayout,
} from "@/features/hmi/systems/thrust/type/thrust-zone.types"

import {
  createCircularCylinderLayout,
  alignZoneToAngle,
} from "@/features/hmi/systems/thrust/utils"

const zones: ThrustZoneLayout[] = [
  {
    code: "A",
    name: "A区",
    cylinderIds: [36,37, 38, 1, 2,3],
    color: "#3b82f6",
  },
  {
    code: "B",
    name: "B区",
    cylinderIds: [4, 5, 6, 7, 8, 9],
    color: "#8b5cf6",
  },
  {
    code: "C",
    name: "C区",
    cylinderIds: [10, 11, 12, 13,14,15],
    color: "#14b8a6",
  },
  {
    code: "D",
    name: "D区",
    cylinderIds: [16, 17, 18, 19,20,21],
    color: "#f59e0b",
  },
  {
    code: "E",
    name: "E区",
    cylinderIds: [22, 23, 24, 25, 26, 27,28],
    color: "#ef4444",
  },
  {
    code: "F",
    name: "F区",
    cylinderIds: [29, 30, 31, 32, 33,34,35],
    color: "#10b981",
  }
]

const cylinders = createCircularCylinderLayout(38,[1,7,13,19,27,35])

export const ttm3ShieldLayout: ShieldLayoutConfig = {
  bodyRadius: 220,
  cylinderRadius: 12,
  distributionRadius: 200,

  zoneArcRadius: 234,
  zoneValuesRadius: 118,

  // 将 A 区中心对齐到正上方
  cylinders: alignZoneToAngle(
    cylinders,
    zones[0].cylinderIds,
    0
  ),

  zones,
}