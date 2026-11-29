import type { ChamberPressurePosition } from "./types"

export const CHAMBER_PRESSURE_POSITIONS = {
  12: { angle: 0, label: "顶部" },
  1: { angle: 30, label: "右上" },
  2: { angle: 60, label: "右上" },
  3: { angle: 90, label: "右侧" },
  4: { angle: 120, label: "右下" },
  5: { angle: 150, label: "右下" },
  6: { angle: 180, label: "底部" },
  7: { angle: 210, label: "左下" },
  8: { angle: 240, label: "左下" },
  9: { angle: 270, label: "左侧" },
  10: { angle: 300, label: "左上" },
  11: { angle: 330, label: "左上" },
} as const satisfies Record<
  ChamberPressurePosition,
  {
    angle: number
    label: string
  }
>