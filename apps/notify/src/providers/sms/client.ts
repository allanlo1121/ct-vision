import { createHmac } from "node:crypto"

import { env } from "../../config/env"

import {
  smsApiResponseSchema,
 
} from "@workspace/shared/schemas"
import type { NotificationSendResult } from "@workspace/notification/outbox"

import { NotificationProviderError } from "../types"

export interface SendSmsMessageInput {
  recipients: string[]
  content: string
}

/**
 * 生成短信 API HMAC 签名
 */
export function buildSmsSignature(
  username: string,
  password: string,
  timestamp: string
): string {
  const payload = `${username}${password}${timestamp}`

  return createHmac("sha256", "chituyunxin").update(payload).digest("hex")
}

/**
 * 批量发送短信
 */
export async function sendSmsMessage({
  recipients,
  content,
}: SendSmsMessageInput): Promise<NotificationSendResult> {
  const config = {
    endpoint: env.SMS_ENDPOINT,
    username: env.SMS_USERNAME,
    password: env.SMS_PASSWORD,
    prefix: env.SMS_PREFIX,
    timeoutMs: env.SMS_TIMEOUT_MS,
  }

  // 1. 手机号去重
  const mobiles = [
    ...new Set(recipients.map((item) => item.trim()).filter(Boolean)),
  ]

  // 2. 校验接收人
  if (mobiles.length === 0 || mobiles.length > 1000) {
    throw new NotificationProviderError(
      "sms",
      "INVALID_RECIPIENTS",
      "短信接收人数必须在 1 至 1000 之间",
      false
    )
  }

  // 3. 校验短信内容
  if (!content.trim()) {
    throw new NotificationProviderError(
      "sms",
      "EMPTY_CONTENT",
      "短信内容不能为空",
      false
    )
  }

  // 4. 生成签名
  const timestamp = Date.now().toString()

  const signature = buildSmsSignature(
    config.username,
    config.password,
    timestamp
  )

  // 5. 添加短信前缀
  const finalContent = [config.prefix, content.trim()].filter(Boolean).join(" ")

  // 6. 批量发送
  const response = await fetch(config.endpoint, {
    method: "POST",

    headers: {
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
      "X-Timestamp": timestamp,
      "X-Signature": signature,
    },

    body: JSON.stringify({
      username: config.username,
      password: config.password,
      mobiles,
      content: finalContent,
    }),

    signal: AbortSignal.timeout(config.timeoutMs),
  })

  // 7. HTTP 异常处理
  if (!response.ok) {
    const retryable =
      response.status === 408 ||
      response.status === 429 ||
      response.status >= 500

    throw new NotificationProviderError(
      "sms",
      response.status,
      `短信 HTTP 请求失败：${response.status} ${response.statusText}`,
      retryable
    )
  }

  // 8. 解析平台响应
  const result = smsApiResponseSchema.parse(await response.json())

  if (result.code !== 200) {
    throw new NotificationProviderError(
      "sms",
      result.code,
      result.message ?? result.msg ?? "短信发送失败",
      true
    )
  }

  // 9. 返回统一发送结果
  return {
    code: result.code,
    message: result.message ?? result.msg ?? "ok",
    messageId: result.data?.batchId?.toString() ?? null,

    responsePayload: result,
  } satisfies NotificationSendResult
}
