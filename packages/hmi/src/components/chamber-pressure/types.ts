export type ChamberPressurePosition =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12

// 土仓压力测点配置
export interface ChamberPressurePointConfig {
  position: ChamberPressurePosition
  label?: string
}

// 土仓压力系统配置
export interface ChamberPressureConfig {
  points: ChamberPressurePointConfig[]
}

// 土仓压力实时数据
export type ChamberPressureData = Partial<
  Record<ChamberPressurePosition, number | null>
>