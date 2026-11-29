


// export type CylinderLayout = {
//   id: number

//   // 安装角度，正上方为 0°
//   angleDeg: number

//   // 覆盖默认的圆周分布半径
//   distributionRadius?: number

//   // 覆盖默认的油缸图元半径
//   radius?: number

//   hasStrokeSensor: boolean
// }


/* ======================================================
 * 实时数据
 * ====================================================== */

export type CylinderStatus =
  "running" | "idle" | "warning" | "alarm" | "offline" | "unknown"

/**
 * 单个油缸实时数据
 */
export type ThrustCylinderRealtimeData = {
  stroke?: number | null
  pressure?: number | null
  speed?: number | null

  status?: CylinderStatus
}


/**
 * 推进油缸设备配置
 */
export interface ThrustCylinderConfig {
  id: number

  // 是否安装行程传感器
  hasStrokeSensor: boolean
}

/**
 * 推进油缸绘图布局
 */
export interface CylinderLayout extends ThrustCylinderConfig {
  // 绘图角度，正上方为 0°，顺时针增加
  angleDeg: number

  // 覆盖默认的圆周分布半径
  distributionRadius?: number

  // 覆盖默认的油缸图元半径
  radius?: number
}