import type {
  NotificationOutbox,
  NotificationSendResult,
} from "@workspace/notification/outbox"

import {
  notificationOutboxRepository,
  notificationAttemptRepository,
} from "../repositories"

import { notificationProviderRegistry } from "../providers"

import { NotificationProviderError } from "../providers/types"

import {
  getNotificationRetryPolicy,
  calculateNextRetryAt,
} from "../utils/retry-policy"

/**
 * 处理单条 Outbox 通知消息
 */
export async function processNotificationMessage(
  message: NotificationOutbox
): Promise<void> {
  const {
    id,
    event_id,
    rule_id,
    channel,
    message_type_code,
    recipients,
    payload,
    attempt_count,
  } = message

  const attemptNo = attempt_count + 1

  const logContext = {
    outboxId: id,
    eventId: event_id,
    ruleId: rule_id,
    channel,
    messageTypeCode: message_type_code,
    attemptNo,
    recipientCount: recipients.length,
  }

  let result: NotificationSendResult

  // =========================================
  // 1. 调用 Provider 发送消息
  // =========================================

  try {
    const provider = notificationProviderRegistry.get(
      channel,
      message_type_code
    )

    result = await provider.send({
      recipients,
      payload,
    })
  } catch (error) {
    await handleNotificationFailure(message, attemptNo, error)

    return
  }

  // =========================================
  // 2. 记录发送成功结果
  // =========================================

  await notificationAttemptRepository.create({
    outbox_id: id,
    attempt_no: attemptNo,
    status: "success",

    provider_message_id: result.messageId ?? null,

    response_code: result.code == null ? null : String(result.code),

    error_message: null,

    invalid_recipients: result.invalidRecipients ?? null,

    response_payload: result.responsePayload,
  })

  // =========================================
  // 3. 更新 Outbox 发送状态
  // =========================================

  await notificationOutboxRepository.markSent(id, result.messageId)

  // =========================================
  // 4. 记录发送日志
  // =========================================

  console.info("通知发送成功", {
    ...logContext,
    providerMessageId: result.messageId,
    responseCode: result.code,
    invalidRecipientCount: result.invalidRecipients?.length ?? null,
  })

  // 存在无效接收人
  if (result.invalidRecipients?.length) {
    console.warn("通知存在无效接收人", {
      ...logContext,
      invalidRecipients: result.invalidRecipients,
    })
  }
}

/**
 * 处理通知发送失败
 */
async function handleNotificationFailure(
  message: NotificationOutbox,
  attemptNo: number,
  error: unknown
): Promise<void> {
  const { id, event_id, rule_id, channel, message_type_code } = message

  // 1. 统一 Provider 异常
  const providerError =
    error instanceof NotificationProviderError
      ? error
      : new NotificationProviderError(
          channel,
          "UNKNOWN_ERROR",
          error instanceof Error ? error.message : String(error),
          true
        )

  const logContext = {
    outboxId: id,
    eventId: event_id,
    ruleId: rule_id,
    channel,
    messageTypeCode: message_type_code,
    attemptNo,
    code: providerError.code,
    error: providerError.message,
  }

  // =========================================
  // 2. 记录本次失败尝试
  // =========================================

  await notificationAttemptRepository.create({
    outbox_id: id,
    attempt_no: attemptNo,
    status: "failed",

    provider_message_id: null,

    response_code: String(providerError.code),

    error_message: providerError.message,

    invalid_recipients: null,

    response_payload: null,
  })

  // =========================================
  // 3. 获取重试策略
  // =========================================

  const policy = getNotificationRetryPolicy(channel)

  const shouldRetry = providerError.retryable && attemptNo < policy.maxAttempts

  // =========================================
  // 4. 最终失败
  // =========================================

  if (!shouldRetry) {
    await notificationOutboxRepository.markFailed(id, providerError.message)

    console.error("通知发送最终失败", {
      ...logContext,
      retryable: providerError.retryable,
      maxAttempts: policy.maxAttempts,
    })

    return
  }

  // =========================================
  // 5. 计算下次重试时间
  // =========================================

  const nextRetryAt = calculateNextRetryAt(attemptNo, policy.retryDelays)

  await notificationOutboxRepository.markRetry(
    id,
    providerError.message,
    nextRetryAt
  )

  console.warn("通知发送失败，等待重试", {
    ...logContext,
    nextRetryAt,
    maxAttempts: policy.maxAttempts,
  })
}
