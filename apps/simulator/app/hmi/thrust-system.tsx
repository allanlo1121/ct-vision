"use client"

import {
  ThrustSystem,
  DEFAULT_SHIELD_LAYOUT,
  adaptThrustRealtimeData,
} from "@workspace/hmi/systems/thrust"

import { useMockThrustData } from "../../mocks/use-mock-thrust-data"

export function ThrustSystemDemo() {
  const values = useMockThrustData()

  const data = adaptThrustRealtimeData(values, DEFAULT_SHIELD_LAYOUT)

  return <ThrustSystem layout={DEFAULT_SHIELD_LAYOUT} data={data} className="mx-auto max-w-[800px] max-h-[80dvh]" />
}
