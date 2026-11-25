
"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import mqtt, { type MqttClient } from "mqtt"

export type MqttConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error"

interface TbmMqttContextValue {
  client: MqttClient | null
  status: MqttConnectionStatus
  error: string | null
}

const TbmMqttContext =
  createContext<TbmMqttContextValue | null>(null)

export function TbmMqttProvider({
  children,
}: {
  children: ReactNode
}) {
  const [client, setClient] = useState<MqttClient | null>(null)
  const [status, setStatus] =
    useState<MqttConnectionStatus>("connecting")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_MQTT_WS_URL
    const username = process.env.NEXT_PUBLIC_MQTT_USERNAME
    const password = process.env.NEXT_PUBLIC_MQTT_PASSWORD
    console.log("[MQTT Provider] 初始化:", {
      url,
      username,
      hasPassword: Boolean(password),
    })

    if (!url) return

    let active = true

    console.log("[MQTT] 开始连接")

    const mqttClient = mqtt.connect(url, {
      clientId: `tbm-web-${Math.random().toString(36).slice(2, 12)}`,
      // 这里接入你后续的 MQTT 凭据获取机制
      username,
      password,
      clean: true,
      reconnectPeriod: 3000,
      connectTimeout: 10000,
      keepalive: 30,
      resubscribe: false,
    })

    mqttClient.on("connect", (connack) => {
        console.log("[MQTT] 连接成功:", connack)
      if (!active) return

      setClient(mqttClient)
      setStatus("connected")
      setError(null)
    })

    mqttClient.on("reconnect", () => {
       console.log("[MQTT] 正在重连")
      if (!active) return
      setStatus("connecting")
    })

    mqttClient.on("close", () => {
       console.warn("[MQTT] 连接关闭")
      if (!active) return
      setClient(null)
      setStatus("disconnected")
    })

    mqttClient.on("error", (err) => {
       console.error("[MQTT] 连接错误:", err)
      if (!active) return
      console.error("[MQTT]", err)
      setStatus("error")
      setError(err.message)
    })

    return () => {
      active = false
      mqttClient.end(true)
    }
  }, [])

  return (
    <TbmMqttContext.Provider
      value={{
        client,
        status: process.env.NEXT_PUBLIC_MQTT_WS_URL
          ? status
          : "error",
        error: process.env.NEXT_PUBLIC_MQTT_WS_URL
          ? error
          : "未配置 MQTT 地址",
      }}
    >
      {children}
    </TbmMqttContext.Provider>
  )
}

export function useTbmMqttContext() {
  const context = useContext(TbmMqttContext)

  if (!context) {
    throw new Error(
      "useTbmMqttContext must be used within TbmMqttProvider"
    )
  }

  return context
}
