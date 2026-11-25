"use client"

import { useEffect, useState } from "react"
import mqtt from "mqtt"

export function MqttTest() {
    const url = process.env.NEXT_PUBLIC_MQTT_WS_URL

    const [status, setStatus] = useState("连接中")
    const [message, setMessage] = useState("暂无数据")

    useEffect(() => {
        if (!url) return

        const client = mqtt.connect(url, {
            clientId: `tbm-web-${Math.random().toString(36).slice(2, 12)}`,
            username: "tbm_monitor",
            password: "z_nN4XMw9PMO55wq",
            clean: true,
            reconnectPeriod: 3000,
            connectTimeout: 10000,
            keepalive: 30,
            resubscribe: true,
        })

        client.on("connect", () => {
            setStatus("已连接")

            client.subscribe(
                "chengtong/crec1137/realdata",
                { qos: 0 },
                (error) => {
                    if (error) {
                        setStatus("订阅失败")
                        console.error("MQTT 订阅失败", error)
                    }
                }
            )
        })

        client.on("message", (topic, payload) => {
            console.log("MQTT 数据", topic, payload.toString())
            setMessage(payload.toString())
        })

        client.on("reconnect", () => {
            setStatus("重连中")
        })

        client.on("close", () => {
            setStatus("连接已断开")
        })

        client.on("error", (error) => {
            console.error("MQTT 连接错误", error)
        })

        return () => {
            client.end(true)
        }
    }, [url])

    const displayStatus = url
        ? status
        : "未配置 MQTT 地址"

    return (
        <div className="space-y-3 rounded-lg border p-4">
            <p>MQTT 状态：{displayStatus}</p>

            <pre className="max-h-80 overflow-auto text-xs">
                {message}
            </pre>
        </div>
    )
}