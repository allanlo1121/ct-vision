
"use client"

import { useEffect, useState } from "react"
import mqtt from "mqtt"

export type MqttConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error"

export interface TbmMqttMessage {
  topic: string
  payload: Record<string, unknown>
  receivedAt: number
}

interface UseTbmMqttOptions {
  tbmCode: string
  username?: string
  password?: string
  staleAfterMs?: number
}

export function useTbmMqtt({
  tbmCode,
  staleAfterMs = 60_000,
}: UseTbmMqttOptions) {
  const url = process.env.NEXT_PUBLIC_MQTT_WS_URL
    const username = process.env.NEXT_PUBLIC_MQTT_USERNAME
    const password = process.env.NEXT_PUBLIC_MQTT_PASSWORD

  const [status, setStatus] =
    useState<MqttConnectionStatus>("connecting")

  const [subscribed, setSubscribed] = useState(false)
  const [data, setData] = useState<TbmMqttMessage | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [now, setNow] = useState(0)

  useEffect(() => {
    if (!url || !tbmCode) return

    const topic = `chengtong/${tbmCode}/up/realdata`

    const client = mqtt.connect(url, {
      clientId: `tbm-web-${Math.random()
        .toString(36)
        .slice(2, 12)}`,

      username,
      password,

      clean: true,
      reconnectPeriod: 3000,
      connectTimeout: 10000,
      keepalive: 30,
      resubscribe: false,
    })

    client.on("connect", () => {
      console.log("[MQTT] Broker 已连接")
      setStatus("connected")
      setError(null)
      setSubscribed(false)

      client.subscribe(
        topic,
        { qos: 0 },
        (err, granted) => {
          if (err || granted?.some((item) => item.qos === 128)) {
            setSubscribed(false)
            setError(err?.message ?? "Topic 订阅被拒绝")
            return
          }

          console.log("[MQTT] Topic 订阅成功", granted)
          setSubscribed(true)
        }
      )
    })

    client.on("message", (receivedTopic, buffer) => {
      console.log("[MQTT] 原始消息:", receivedTopic)

      if (receivedTopic !== topic) return

      try {
        const parsed: unknown = JSON.parse(buffer.toString())

        if (
          typeof parsed !== "object" ||
          parsed === null ||
          Array.isArray(parsed)
        ) {
          throw new Error("MQTT 消息不是 JSON 对象")
        }

        setData({
          topic: receivedTopic,
          payload: parsed as Record<string, unknown>,
          receivedAt: Date.now(),
        })
      } catch (err) {
        console.error("[MQTT] 数据解析失败", err)
      }
    })

    client.on("reconnect", () => {
      setStatus("connecting")
      setSubscribed(false)
    })

    client.on("close", () => {
      setStatus("disconnected")
      setSubscribed(false)
    })

    client.on("error", (err) => {
      console.error("[MQTT] 连接错误", err)
      setStatus("error")
      setError(err.message)
    })

    return () => {
      client.end(true)
    }
  }, [url, tbmCode, username, password])

  // 仅用于判断接收数据是否超时
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now())
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  const isStale =
    data === null ||
    (now > 0 && now - data.receivedAt > staleAfterMs)

  return {
    data,
    status: url ? status : "error",
    subscribed,
    isStale,
    error: url ? error : "未配置 MQTT WebSocket 地址",
  }
}
