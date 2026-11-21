import { pool } from "./db/pool"
import { startSubscriber, stopSubscriber } from "./mqtt/subscriber"

async function bootstrap(): Promise<void> {
    console.log("[Ingest] Starting service...")

    // 检查数据库连接
    await pool.query("select 1")

    console.log("[Ingest] PostgreSQL connected")

    // 启动 MQTT 订阅
    await startSubscriber()

    console.log("[Ingest] Service started")
}

let isShuttingDown = false

async function shutdown(signal: string): Promise<void> {
    if (isShuttingDown) return

    isShuttingDown = true

    console.log(`[Ingest] Received ${signal}, shutting down...`)

    try {
        await stopSubscriber()

        await pool.end()

        console.log("[Ingest] Service stopped")

        process.exit(0)
    } catch (error) {
        console.error("[Ingest] Shutdown failed:", error)

        process.exit(1)
    }
}

process.on("SIGINT", () => void shutdown("SIGINT"))
process.on("SIGTERM", () => void shutdown("SIGTERM"))

bootstrap().catch((error) => {
    console.error("[Ingest] Startup failed:", error)

    process.exit(1)
})