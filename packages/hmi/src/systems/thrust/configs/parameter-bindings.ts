import type {
  ThrustParameterBinding,
  ThrustZoneParameterBinding,
} from "../types"

export const THRUST_ZONE_PARAMETER_BINDINGS: Record<
  string,
  ThrustZoneParameterBinding
> = {
  A: {
    stroke: "s050001019",
    pressure: "s050001010",
    speed: "s050006020",
  },
  B: {
    stroke: "s0500001020",
    pressure: "s050001011",
    speed: "s050006021",
  },
  C: {
    stroke: "s0500001021",
    pressure: "s050001012",
    speed: "s050006022",
  },
  D: {
    stroke: "s0500001022",
    pressure: "s050001013",
    speed: "s050006023",
  },
  E: {
    stroke: "s0500001023",
    pressure: "s050001014",
    speed: "s050006024",
  },
  F: {
    stroke: "s0500001024",
    pressure: "s050001015",
    speed: "s050006025",
  },
}

export const THRUST_PARAMETER_BINDINGS = {
  totalThrust: "s050001001",
  averageSpeed: "s050009003",
  penetration: "s050109001",
  cutterheadRpm: "s010109001",
} as const satisfies ThrustParameterBinding
