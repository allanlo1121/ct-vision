"use client"
import { useEffect, useState } from "react"
import { adaptTelemetry, createMockMessage, parseTelemetry, type TelemetryMessage } from "@/lib/realdata/telemetry"
import type { SimulatorTbmConfig } from "@/lib/tbm/simulator-config"

export function useSimulatorTelemetry(config: SimulatorTbmConfig | undefined) {
  const [message, setMessage] = useState<TelemetryMessage | null>(null)
  useEffect(() => {
    if (!config) return
    let tick = 0
    const receive = () => {
      const next = parseTelemetry(JSON.stringify(createMockMessage(config.tbmCode, tick++)))
      setMessage(next)
    }
    receive()
    const timer = setInterval(receive, 1000)
    return () => clearInterval(timer)
  }, [config])
  return config && message?.tbmCode === config.tbmCode ? adaptTelemetry(message, config) : undefined
}
