import type { ThrustZoneParameterBinding } from "../types"

export const THRUST_ZONE_PARAMETER_BINDINGS: Record<
  string,
  ThrustZoneParameterBinding
> = {
  A: {
    stroke: "s050001019",
    pressure: "s050001010",
    speed: "s050006020",
  },
  B:{
    stroke: "s0500021020",
    pressure: "s050001011",
    speed: "s050006021"
  }
}
