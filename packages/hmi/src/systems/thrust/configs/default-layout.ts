import type {
  ShieldLayoutConfig,
  ThrustZoneLayout,
} from "../type/thrust-zone.types"

import {
  createCircularCylinderLayout,
  alignZoneToAngle,
} from "../utils"

const zones: ThrustZoneLayout[] = [
  {
    code: "A",
    name: "A区",
    cylinderIds: [18, 19, 1, 2],
    color: "#3b82f6",
  },
  {
    code: "B",
    name: "B区",
    cylinderIds: [3, 4, 5, 6, 7],
    color: "#8b5cf6",
  },
  {
    code: "C",
    name: "C区",
    cylinderIds: [8, 9, 10, 11, 12],
    color: "#14b8a6",
  },
  {
    code: "D",
    name: "D区",
    cylinderIds: [13, 14, 15, 16, 17],
    color: "#f59e0b",
  },
]

const cylinders = createCircularCylinderLayout(19)

export const DEFAULT_SHIELD_LAYOUT: ShieldLayoutConfig = {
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