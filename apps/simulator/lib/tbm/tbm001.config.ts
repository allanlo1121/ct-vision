import type {
  ThrustSystemConfig,
  ThrustZoneConfig,
} from "@workspace/hmi/components/thrust"

const zones: ThrustZoneConfig[] = [
  {
    code: "A",
    name: "A区",
    cylinderIds: [18, 19, 1],
  },
  {
    code: "B",
    name: "B区",
    cylinderIds: [2, 3, 4],
  },
  {
    code: "C",
    name: "C区",
    cylinderIds: [5, 6, 7],
  },
  {
    code: "D",
    name: "D区",
    cylinderIds: [8, 9, 10, 11],
  },
  {
    code: "E",
    name: "E区",
    cylinderIds: [12, 13, 14],
  },
  {
    code: "F",
    name: "F区",
    cylinderIds: [15, 16, 17],
  },
]

const cylinders = [
  { id: 1, hasStrokeSensor: false },
  { id: 2, hasStrokeSensor: false },
  { id: 3, hasStrokeSensor: true },
  { id: 4, hasStrokeSensor: false },
  { id: 5, hasStrokeSensor: false },
  { id: 6, hasStrokeSensor: true },
  { id: 7, hasStrokeSensor: false },
  { id: 8, hasStrokeSensor: false },
  { id: 9, hasStrokeSensor: false },
  { id: 10, hasStrokeSensor: false },
  { id: 11, hasStrokeSensor: true },
  { id: 12, hasStrokeSensor: false },
  { id: 13, hasStrokeSensor: true },
  { id: 14, hasStrokeSensor: false },
  { id: 15, hasStrokeSensor: false },
  { id: 16, hasStrokeSensor: true },
  { id: 17, hasStrokeSensor: false },
  { id: 18, hasStrokeSensor: false },
  { id: 19, hasStrokeSensor: true },
]

export const tbm001_thrust_config: ThrustSystemConfig = {
  cylinders: cylinders,
  zones,
}
