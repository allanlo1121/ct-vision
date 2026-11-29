import type { CylinderLayout, ThrustCylinderConfig } from "./cylinder.types"

import type { ThrustZoneConfig, ThrustZoneLayout } from "./zone.types"

export interface ThrustSystemConfig {
  cylinders: ThrustCylinderConfig[]
  zones: ThrustZoneConfig[]
}

export interface ThrustRenderConfig {
  bodyRadius: number
  cylinderRadius: number
  distributionRadius: number

  zoneArcRadius: number
  zoneValuesRadius: number
}

/**
 * TBM 推进系统设备结构配置
 */
export interface ThrustSystemConfig {
  cylinders: ThrustCylinderConfig[]
  zones: ThrustZoneConfig[]
}

/**
 * 盾体完整绘图布局
 */
export interface ShieldLayoutConfig extends ThrustRenderConfig {
  cylinders: CylinderLayout[]
  zones: ThrustZoneLayout[]
}

  /**
 * 推进系统组件显示选项
 */
export interface ThrustDisplayOptions {
  showZoneArcs?: boolean
  showZoneValues?: boolean
  showSummary?: boolean
  showRotationIndicator?: boolean
}
