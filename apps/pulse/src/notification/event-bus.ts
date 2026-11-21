import { EventEmitter } from "node:events"
import type { PulseEvent } from "./types"

class PulseEventBus {
  private emitter = new EventEmitter()

  publish(event: PulseEvent): void {
    this.emitter.emit("pulse.event", event)
  }

  subscribe(
    handler: (event: PulseEvent) => void
  ): () => void {
    this.emitter.on("pulse.event", handler)

    return () => {
      this.emitter.off("pulse.event", handler)
    }
  }
}

export const pulseEventBus = new PulseEventBus()