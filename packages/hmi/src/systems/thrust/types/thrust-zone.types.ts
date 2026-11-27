

import type { Point } from "../../../utils/geometry"
export type ParameterCode = string
/* ======================================================
 * 静态布局配置
 * ====================================================== */

/**
 * 单个推进油缸的位置配置
 */
import type {
  CylinderLayout,
  ThrustCylinderRealtimeData,
} from "./cylinder.types"

/**
 * 推进分区配置
 */
export type ThrustZoneLayout = {
  code: string
  name: string

  cylinderIds: number[]

  color?: string

  // 分区参数面板位置，可选
  labelPosition?: Point
}

/**
 * 盾体布局配置
 */
export type ShieldLayoutConfig = {
  bodyRadius: number
  cylinderRadius: number
  distributionRadius: number

  // 分区圆弧所在半径
  zoneArcRadius?: number

  // 分区参数面板分布半径
  zoneValuesRadius?: number

  cylinders: CylinderLayout[]
  zones: ThrustZoneLayout[]
}

/**
 * 分区实时数据
 */
export type ThrustZoneRealtimeData = {
  stroke?: number | null
  pressure?: number | null
  speed?: number | null
  thrust?: number | null
}

/**
 * 推进系统实时数据
 */
export type ThrustRealtimeData = {
  totalThrust?: number | null
  averageSpeed?: number | null
  penetration?: number | null

  // 刀盘转速
  cutterheadRpm?: number | null

  cylinders?: Partial<Record<number, ThrustCylinderRealtimeData>>

  zones?: Partial<Record<string, ThrustZoneRealtimeData>>
}

/* ======================================================
 * 内部渲染类型
 * ====================================================== */

/**
 * 单段分区圆弧
 *
 * 一个分区可以包含多段圆弧
 */
export type ThrustZoneArcSegment = {
  startAngleDeg: number
  endAngleDeg: number
}

/**
 * 计算后的分区布局
 */
export type ResolvedThrustZoneLayout = ThrustZoneLayout & {
  color: string
  segments: ThrustZoneArcSegment[]
  centerAngleDeg: number
}

export type ThrustZoneParameterBinding = {
  stroke?: ParameterCode
  pressure?: ParameterCode
  speed?: ParameterCode
  thrust?: ParameterCode
}

export type ThrustParameterBinding = {
  totalThrust?: ParameterCode
  averageSpeed?: ParameterCode
  penetration?: ParameterCode
  cutterheadRpm?: ParameterCode
}
