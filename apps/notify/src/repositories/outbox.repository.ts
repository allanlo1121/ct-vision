import { supabase } from "../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import {
  notificationOutboxSchema,
  type NotificationOutboxRepository,
  CreateNotificationOutboxInput,
  NotificationOutbox,
} from "@workspace/notification/outbox"

export const notificationOutboxRepository: NotificationOutboxRepository = {
  async findById(id: number): Promise<NotificationOutbox | null> {
    const { data, error } = await supabase
      .schema("notification")
      .from("outbox")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    assertNoError(error)

    return data ? notificationOutboxSchema.parse(data) : null
  },

  // 批量入队，忽略重复消息
  async enqueue(items: CreateNotificationOutboxInput[]): Promise<void> {
    if (items.length === 0) {
      return
    }

    const { error } = await supabase
      .schema("notification")
      .from("outbox")
      .upsert(items, {
        onConflict: "event_id,rule_id",
        ignoreDuplicates: true,
      })

    assertNoError(error)
  },

  // 原子领取待发送消息
  async claimPending(limit: number): Promise<NotificationOutbox[]> {
    if (limit <= 0) return []

    const { data, error } = await supabase
      .schema("notification")
      .rpc("claim_outbox", {
        p_limit: limit,
      })

    assertNoError(error)

    return notificationOutboxSchema.array().parse(data ?? [])
  },

  // 标记发送成功
  async markSent(id: number, providerMessageId: string | null): Promise<void> {
    const { data, error } = await supabase
      .schema("notification")
      .from("outbox")
      .update({
        status: "sent",
        sent_at: new Date().toISOString(),
        processing_at: null,
        next_retry_at: null,
        last_error: null,
        provider_message_id: providerMessageId ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("status", "processing")
      .select("id")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new Error(`通知任务 ${id} 不存在或不处于发送中状态`)
    }
  },

  // 发送失败，安排下一次重试
  async markRetry(
    id: number,
    message: string,
    nextRetryAt: string
  ): Promise<void> {
    const { data, error } = await supabase
      .schema("notification")
      .from("outbox")
      .update({
        status: "pending",
        next_retry_at: nextRetryAt,
        last_error: message,
        processing_at: null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("status", "processing")
      .select("id")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new Error(`通知任务 ${id} 不存在或不处于发送中状态`)
    }
  },

  // 标记最终失败
  async markFailed(id: number, message: string): Promise<void> {
    const { data, error } = await supabase
      .schema("notification")
      .from("outbox")
      .update({
        status: "failed",
        last_error: message,
        processing_at: null,
        next_retry_at: null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("status", "processing")
      .select("id")
      .maybeSingle()

    assertNoError(error)

    if (!data) {
      throw new Error(`通知任务 ${id} 不存在或不处于发送中状态`)
    }
  },
}
