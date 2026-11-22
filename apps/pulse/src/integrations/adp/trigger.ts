import type { AdpEvent } from "./types"
import { adpTriggerConfigs } from "./config"

export async function triggerAdpEvent(
  event: AdpEvent
): Promise<void> {
  const config = adpTriggerConfigs[event.type]

  // 未配置触发器，不执行
  if (!config) return

  if (!config.webhook || !config.token) {
    throw new Error(
      `ADP trigger configuration missing: ${event.type}`
    )
  }

  const response = await fetch(config.webhook, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.token}`,
    },
    body: JSON.stringify(event.payload),
    signal: AbortSignal.timeout(10_000),
  })
  console.log(`ADP trigger response: ${event.type},${JSON.stringify(event.payload)} ${response.status}`)
  if (!response.ok) {
    throw new Error(
      `ADP trigger failed: ${event.type}, ${response.status}`
    )
  }
}