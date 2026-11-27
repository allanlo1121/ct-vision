import type { LayoutItem } from "react-grid-layout"

export const DEFAULT_HMI_LAYOUT = {
  cutterhead: {
    x: 0,
    y: 0,
    w: 2,
    h: 4,
  },

  thrustSystem: {
    x: 4,
    y: 0,
    w: 4,
    h: 4,
  },

  chamberPressure: {
    x: 8,
    y: 0,
    w: 2,
    h: 2,
  },

  articulation: {
    x: 10,
    y: 0,
    w: 2,
    h: 2,
  },
  secondaryGrouting: {
    x: 4,
    y: 6,
    w: 4,
    h: 2,
  },
} satisfies Record<string, Omit<LayoutItem, "i">>
