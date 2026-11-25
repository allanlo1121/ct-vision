"use client"

import { Badge } from "@workspace/ui/components/badge"

import type { MqttConnectionStatus } from
  "../hooks/use-tbm-mqtt"

interface TbmRealtimeStatusProps {
  status: MqttConnectionStatus
  subscribed: boolean
  isStale: boolean
  error: string | null
}

export function TbmRealtimeStatus({
  status,
  subscribed,
  isStale,
  error,
}: TbmRealtimeStatusProps) {
  const label =
    status === "connecting"
      ? "连接中"
      : status === "disconnected"
        ? "连接断开"
        : status === "error"
          ? "连接异常"
          : !subscribed
            ? "订阅中"
            : isStale
              ? "数据超时"
              : "实时数据正常"

  return (
    <div className="flex items-center gap-2">
      <Badge
        variant={
          status === "connected" &&
          subscribed &&
          !isStale
            ? "default"
            : "secondary"
        }
      >
        {label}
      </Badge>

      {error && (
        <span className="text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  )
}