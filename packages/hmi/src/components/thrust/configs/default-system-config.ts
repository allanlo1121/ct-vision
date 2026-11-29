import { createThrustCylinderConfigs } from "../lib/create-thrust-cylinder-config"

import type {
  ThrustSystemConfig,
  ThrustZoneConfig,
} from "../types"

const zones: ThrustZoneConfig[] = [
  {
    code: "A",
    name: "A区",
    cylinderIds: [22, 23, 24, 1, 2, 3],
  },
  {
    code: "B",
    name: "B区",
    cylinderIds: [4, 5, 6, 7, 8, 9],
  },
  {
    code: "C",
    name: "C区",
    cylinderIds: [10, 11, 12, 13, 14, 15],
  },
  {
    code: "D",
    name: "D区",
    cylinderIds: [16, 17, 18, 19, 20, 21],
  },
]

export const DEFAULT_THRUST_SYSTEM_CONFIG: ThrustSystemConfig = {
  cylinders: createThrustCylinderConfigs(24, [1, 7, 13, 19]),
  zones,
}