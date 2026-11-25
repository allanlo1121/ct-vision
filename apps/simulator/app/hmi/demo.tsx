"use client"

import {
  ThrustSystem,
} from "@/features/hmi/systems/thrust/components/thrust-system"

import {
  DEFAULT_SHIELD_LAYOUT,
} from "@/features/hmi/systems/thrust/configs/default-layout"

import type {
  ThrustRealtimeData,
} from "@/features/hmi/systems/thrust/type/thrust-zone.types"
import { ttm3ShieldLayout } from "./data";

const mockData: ThrustRealtimeData = {
  totalThrust: 28560,
  averageSpeed: 35.6,
  penetration: 12.8,
  cutterheadRpm: 3,
  cylinders: {
    1: { stroke: 1520, status: "running" },
    2: { stroke: 1521, status: "running" },
    3: { stroke: 1528, status: "running" },
    4: { stroke: 1530, status: "running" },
    5: { stroke: 1532, status: "running" },
    6: { stroke: 1535, status: "alarm" },
    7: { stroke: 1532, status: "running" },
    8: { stroke: 1534, status: "running" },
    9: { stroke: 1535, status: "running" },
    10: { stroke: 1535, status: "idle" },
    11: { stroke: 1534, status: "running" },
    12: { stroke: 1528, status: "running" },
    13: { stroke: 1527, status: "warning" },
    14: { stroke: 1525, status: "running" },
    15: { stroke: 1518, status: "running" },
    16: { stroke: 1517, status: "running" },
    17: { stroke: 1519, status: "running" },
    18: { stroke: 1520, status: "running" },
    19: { stroke: 1520, status: "running" },
    20: { stroke: 1521, status: "running" },
    21: { stroke: 1522, status: "running" },
    22: { stroke: 1523, status: "running" },
    23: { stroke: 1524, status: "running" },
    24: { stroke: 1525, status: "running" },
  },

  zones: {
    A: {
      stroke: 1520,
      pressure: 18.2,
      speed: 35.2,
    },
    B: {
      stroke: 1535,
      pressure: 19.5,
      speed: 36.1,
    },
    C: {
      stroke: 1535,
      pressure: 17.8,
      speed: 35.4,
    },
    D: {
      stroke: 1517,
      pressure: 18.6,
      speed: 35.7,
    },
    E: {
      stroke: 1520,
      pressure: 18.2,
      speed: 35.2,
    },
    F: {
      stroke: 1525,
      pressure: 19.0,
      speed: 36.0,
    }
  },
}

export function ThrustSystemDemo() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <ThrustSystem
        layout={ttm3ShieldLayout}
        data={mockData}
        onZoneSelect={(zoneCode) => {
          console.log("选中分区:", zoneCode)
        }}
        onCylinderSelect={(cylinderId) => {
          console.log("选中油缸:", cylinderId)
        }}
      />
    </div>
  )
}