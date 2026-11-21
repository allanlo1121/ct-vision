import { z } from "zod"



export const notificatonDedupMode = z
    .enum(["calendar_day", "fixed_window"])
    .meta({
        title: "通知去重模式",
        description: "通知事件的去重策略",
    })

export type NotificatonDedupMode = z.infer<typeof notificatonDedupMode>

export const notificatonDedupModeLabels = {
    calendar_day: "按天去重",
    fixed_window: "按固定窗口去重",
} as const satisfies Record<NotificatonDedupMode, string>

export const notificatonDedupModeOptions = notificatonDedupMode.options.map((value) => ({
    value,
    label: notificatonDedupModeLabels[value]
}))