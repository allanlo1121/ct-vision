import { mqttClient } from "./client"
import { mapRealdata } from "../realdata/mapper"
import { handleRealdata } from "../realdata/handler"
import { handleHeartbeat } from "../connectivity/handler"

export function startSubscriber(): void {
    mqttClient.on("connect", () => {
        // 根据实际 MQTT topic 调整
        mqttClient.subscribe(
            [
                "chengtong/+/up/realdata",
                "chengtong/+/up/heartbeat",
            ],
            (error) => {
                if (error) {
                    console.error("[MQTT] Subscribe failed", error)
                }
            }
        )
    })

    mqttClient.on("message", (topic, payload) => {
        void handleMessage(topic, payload).catch((error) => {
            console.error("[MQTT] Message processing failed:", {
                topic,
                error,
            })
        })
    })

    mqttClient.connect()
}

async function handleMessage(
    topic: string,
    payload: Buffer
): Promise<void> {
    // 后续迁移原来 Pulse 中的消息解析和分发逻辑
    const parts = topic.split("/")

    if (parts.length !== 4 || parts[0] !== "chengtong" || parts[2] !== "up") {
        console.warn("Invalid MQTT topic", { topic })
        return
    }
    const tbmCode = parts[1]
    const messageType = parts[3]

    let raw: unknown

    try {
        raw = JSON.parse(payload.toString())
    } catch (error) {
        console.error("Invalid MQTT JSON", {
            tbmCode,
            topic,
            error,
        })
        return
    }

    switch (messageType) {
        case "realdata":
            console.log(
                `[MQTT] ${new Date().toLocaleString("zh-CN", {
                    timeZone: "Asia/Shanghai",
                    hour12: false,
                })} | topic: ${topic}`
            )
            const data = mapRealdata(raw)

            // 原始数据存储
            void handleRealdata(tbmCode, data).catch((error) => {
                console.error("Realdata ingestion failed", {
                    tbmCode,
                    error,
                })
            })


            break

        case "heartbeat":
            await handleHeartbeat(tbmCode, raw)
            break

        default:
            console.warn("Unsupported MQTT message type", {
                topic,
                messageType,
            })
    }
}

export async function stopSubscriber(): Promise<void> {
    await mqttClient.endAsync()
}