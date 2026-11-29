"use client"
import { useEffect, useMemo, useState } from "react"
import {
  adaptTelemetry,
  createMockMessage,
  parseTelemetry,
  type TelemetryMessage,
} from "@/lib/monitor/telemetry"
import type { SimulatorTbmConfig } from "@/lib/monitor/tbm/simulator-config"
import { useTbmRealtime } from "./use-tbm-realtime"

export function useMonitorTelemetry(config: SimulatorTbmConfig, demo: boolean) {
  const source = useTbmRealtime(demo ? "" : config.tbmCode)
  const [mock, setMock] = useState<TelemetryMessage | null>(null)
  useEffect(() => {
    if (!demo) return
    let tick = 0
    const update = () =>
      setMock(
        parseTelemetry(
          JSON.stringify(createMockMessage(config.tbmCode, tick++))
        )
      )
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [config.tbmCode, demo])
  return useMemo(() => {
    try {
      const message = demo
        ? mock
        : source.data && !source.isStale && source.status === "connected"
          ? parseTelemetry(JSON.stringify(source.data.payload))
          : null
      if (message && message.tbmCode !== config.tbmCode)
        throw new Error("消息设备编号与当前页面不一致")
      return {
        realtime: message ? adaptTelemetry(message, config) : undefined,
        error: demo ? null : source.error,
        status: demo
          ? "模拟数据"
          : source.isStale
            ? "等待数据 / 数据过期"
            : source.status,
      }
    } catch (error) {
      return {
        realtime: undefined,
        error: error instanceof Error ? error.message : "消息转换失败",
        status: "数据格式错误",
      }
    }
  }, [
    config,
    demo,
    mock,
    source.data,
    source.isStale,
    source.status,
    source.error,
  ])
}
