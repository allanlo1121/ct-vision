import type { LayoutItem } from "react-grid-layout"

export const DEFAULT_HMI_LAYOUT = {
  guidance: {
    x: 0,
    y: 0,
    w: 4,
    h: 4,
  },
  guidanceDeviation: {
    x: 0,
    y: 4,
    w: 4,
    h: 4,
  },
  cutterhead: {
    x: 12,
    y: 3,
    w: 2,
    h: 4,
  },

  thrustSystem: {
    x: 4,
    y: 0,
    w: 8,
    h: 8,
  },

  chamberPressure: {
    x: 12,
    y: 0,
    w: 2,
    h: 2,
  },

  articulation: {
    x: 14,
    y: 0,
    w: 2,
    h: 2,
  },
  synchronousGrouting: {
    x: 4,
    y: 8,
    w: 6,
    h: 2,
  },
  secondaryGrouting: {
    x: 10,
    y: 8,
    w: 4,
    h: 2,
  },

  screwConveyor: {
    x: 14,
    y: 3,
    w: 2,
    h: 4,
  },
  shieldAttitude: {
    x: 0,
    y: 8,
    w: 2,
    h: 2,
  },
}
