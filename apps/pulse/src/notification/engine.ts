import { pulseEventBus } from "./event-bus"
import { handleAlarmDetected, handleAlarmSuspicious } from "./handlers/alarm"
import { handlePhaseChanged } from "./handlers/phase"
import { handleRingChanged } from "./handlers/ring"
import { handleProcessingError } from "./handlers/processing-error"
import type { PulseEvent } from "./types"
// import { handlePhaseChanged } from "./handlers/phase"

export class NotificationEngine {
    private unsubscribe?: () => void

    start(): void {
        if (this.unsubscribe) return

        this.unsubscribe = pulseEventBus.subscribe((event) => {
            void this.handle(event).catch((error) => {
                console.error(
                    "[NotificationEngine] Event handling failed",
                    event.type,
                    error
                )
            })
        })

        console.log("[NotificationEngine] Started")
    }

    stop(): void {
        this.unsubscribe?.()
        this.unsubscribe = undefined

        console.log("[NotificationEngine] Stopped")
    }

    private async handle(event: PulseEvent): Promise<void> {
        switch (event.type) {
            case "alarm.detected":
                await handleAlarmDetected(event)
                console.log("[Notification] Alarm:", event)
                break
            case "alarm.suspicious":
                await handleAlarmSuspicious(event)
                console.log("[Notification] Alarm Suspicious:", event)
                break

            case "ring.changed":
                await handleRingChanged(event)
                // console.log("[Notification] Ring:", event)
                break

            case "phase.changed":
                await handlePhaseChanged(event)
                // console.log("[Notification] Phase Changed:", event)
                break

            case "processing.error":
                await handleProcessingError(event)
                // console.log("[Notification] Processing Error:", event)
                break

        }
    }
}

export const notificationEngine = new NotificationEngine()