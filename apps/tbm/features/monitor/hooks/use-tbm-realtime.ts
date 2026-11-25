
"use client"

import { useEffect, useState } from "react"

import {
    useTbmMqttContext,
} from "../providers/tbm-mqtt-provider"

export interface TbmRealtimeData {
    topic: string
    payload: Record<string, unknown>
    receivedAt: number
}

export function useTbmRealtime(
    tbmCode: string,
    staleAfterMs = 60_000
) {
    const {
        client,
        status,
        error: connectionError,
    } = useTbmMqttContext()

    console.log("[MQTT Hook] Render:", {
        tbmCode,
        hasClient: !!client,
        status,
    })

    const topic = `chengtong/${tbmCode}/up/realdata`

    const [data, setData] =
        useState<TbmRealtimeData | null>(null)

    const [subscribedTopic, setSubscribedTopic] =
        useState<string | null>(null)

    const [subscriptionError, setSubscriptionError] = useState<{
        topic: string
        message: string
    } | null>(null)

    const [now, setNow] = useState<number | null>(null)

    useEffect(() => {
        if (!client || status !== "connected" || !tbmCode) {
            return
        }

        let active = true

        const handleMessage = (
            receivedTopic: string,
            payload: Uint8Array
        ) => {
            // 必须放在 Topic 判断之前
            console.log("[MQTT] 收到消息:", receivedTopic)

            if (!active || receivedTopic !== topic) return

            try {
                const parsed = JSON.parse(
                    new TextDecoder().decode(payload)
                )

                console.log("[MQTT] 数据解析成功:", parsed)

                setData({
                    topic: receivedTopic,
                    payload: parsed,
                    receivedAt: Date.now(),
                })
            } catch (err) {
                console.error("[MQTT] 数据解析失败:", err)
            }
        }

        client.on("message", handleMessage)

        console.log("[MQTT] 消息监听器已注册")

        client.subscribe(
            topic,
            { qos: 0 },
            (err, granted) => {
                console.log("[MQTT] 订阅结果:", {
                    topic,
                    error: err,
                    granted,
                })
                if (!active) return

                const rejected =
                    granted?.some((item) => item.qos === 128) ?? false

                if (err || rejected) {
                    setSubscriptionError({
                        topic,
                        message: err?.message ?? "Topic 订阅被拒绝",
                    })
                    setSubscribedTopic(null)
                    return
                }

                setSubscriptionError(null)
                setSubscribedTopic(topic)
            }
        )

        return () => {
            active = false
            client.off("message", handleMessage)

            client.unsubscribe(topic, (err) => {
                if (err) {
                    console.warn("[MQTT] 取消订阅失败", err)
                }
            })
        }
    }, [client, status, tbmCode, topic])

    // 定期检查数据是否超时
    useEffect(() => {
        const timer = window.setInterval(() => {
            setNow(Date.now())
        }, 5000)

        return () => window.clearInterval(timer)
    }, [])

    // 防止切换 TBM 后显示上一台设备的数据
    const currentData = data?.topic === topic ? data : null

    const subscribed =
        status === "connected" &&
        subscribedTopic === topic

    const isStale =
        currentData === null ||
        (now !== null &&
            now - currentData.receivedAt > staleAfterMs)

    const error =
        connectionError ??
        (subscriptionError?.topic === topic
            ? subscriptionError.message
            : null)

    return {
        data: currentData,
        status,
        subscribed,
        isStale,
        error,
    }
}
