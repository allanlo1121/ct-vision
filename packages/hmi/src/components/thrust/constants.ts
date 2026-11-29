import type { CylinderStatus } from "./types"

// 默认分区颜色
export const DEFAULT_THRUST_ZONE_COLORS = [
  "#3b82f6", // 蓝色
  "#8b5cf6", // 紫色
  "#14b8a6", // 青色
  "#f59e0b", // 橙色
  "#ec4899", // 粉色
  "#84cc16", // 黄绿色
] as const

// 油缸状态颜色
export const CYLINDER_STATUS_COLORS: Record<CylinderStatus, string> = {
  running: "#22c55e",
  idle: "#94a3b8",
  warning: "#eab308",
  alarm: "#ef4444",
  offline: "#475569",
  unknown: "#64748b",
}

// 油缸状态名称
export const CYLINDER_STATUS_LABELS: Record<CylinderStatus, string> = {
  running: "运行",
  idle: "待机",
  warning: "预警",
  alarm: "报警",
  offline: "离线",
  unknown: "未知",
}
