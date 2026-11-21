import mqtt from "mqtt"
import { env } from "../config/env"

export const mqttClient = mqtt.connect(env.MQTT_URL, {
    clientId: "ct-vision-ingest",
    username: env.MQTT_USERNAME,
    password: env.MQTT_PASSWORD,

    clean: false,
    keepalive: 60,
    reconnectPeriod: 5_000,
    connectTimeout: 10_000,

    manualConnect: true,
})

mqttClient.on("connect", () => {
    console.log("[MQTT] Connected")
})

mqttClient.on("reconnect", () => {
    console.log("[MQTT] Reconnecting...")
})

mqttClient.on("offline", () => {
    console.warn("[MQTT] Offline")
})

mqttClient.on("error", (error) => {
    console.error("[MQTT] Error:", error)
})