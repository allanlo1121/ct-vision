// 分区颜色
export const HMI_ZONE_COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#14b8a6",
  "#f59e0b",
  "#6366f1",
  "#10b981",
  "#ec4899",
  "#64748b",
] as const

// 设备状态颜色
export const HMI_STATUS_COLORS = {
  running: "#22c55e",
  idle: "#94a3b8",
  warning: "#eab308",
  alarm: "#ef4444",
  offline: "#475569",
  unknown: "#64748b",
} as const

// 获取分区颜色
export function getZoneColor(index: number): string {
  return HMI_ZONE_COLORS[index % HMI_ZONE_COLORS.length]!
}
