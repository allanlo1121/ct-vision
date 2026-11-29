export const HMI_WIDGET_SIZES = {
  "2x2": { w: 2, h: 2 },
  "2x3": { w: 2, h: 3 },
  "4x2": { w: 4, h: 2 },
  "6x2": { w: 6, h: 2 },
  "8x2": { w: 8, h: 2 },

  "2x4": { w: 2, h: 4 },
  "2x6": { w: 2, h: 6 },

  "4x4": { w: 4, h: 4 },
  "4x6": { w: 4, h: 6 },
  "4x8": { w: 4, h: 8 },

  "6x4": { w: 6, h: 4 },
  "6x6": { w: 6, h: 6 },
  "6x8": { w: 6, h: 8 },
  "8x8": { w: 8, h: 8 },
} as const

export type HmiWidgetSize = keyof typeof HMI_WIDGET_SIZES