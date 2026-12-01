import { z } from "zod"

import type { NotificationSendResult } from "@workspace/notification/outbox"

import { NotificationProviderError } from "../types"

import { getWecomAccessToken, invalidateWecomAccessToken } from "./access-token"

import type { WecomMessageType } from "./schemas"

const wecomResponseSchema = z.object({
  errcode: z.number(),
  errmsg: z.string(),
  msgid: z.string().optional(),
  invaliduser: z.string().optional(),
  unlicenseduser: z.string().optional(),
  invalidparty: z.string().optional(),
  invalidtag: z.string().optional(),
  response_code: z.string().optional(),
})

// Token 失效相关错误
const TOKEN_ERROR_CODES = new Set([40014, 42001])

// 可重试错误
const RETRYABLE_ERROR_CODES = new Set([-1, 45009])

type SendWecomMessageInput = {
  messageType: WecomMessageType
  recipients: string[]
  payload: Record<string, unknown>
}

export async function sendWecomMessage(
  input: SendWecomMessageInput
): Promise<NotificationSendResult> {
  const agentId = Number(process.env.WECOM_AGENT_ID)

  if (!Number.isSafeInteger(agentId) || agentId <= 0) {
    throw new NotificationProviderError(
      "wecom",
      "INVALID_AGENT_ID",
      "企业微信 Agent ID 未正确配置",
      false
    )
  }

  const recipients = [
    ...new Set(input.recipients.map((item) => item.trim()).filter(Boolean)),
  ].sort()

  if (recipients.length === 0 || recipients.length > 1000) {
    throw new NotificationProviderError(
      "wecom",
      "INVALID_RECIPIENTS",
      "企业微信接收人数必须在 1 至 1000 之间",
      false
    )
  }

  // 防止接收地址意外转换成全员发送
  if (recipients.some((item) => item === "@all" || item.includes("|"))) {
    throw new NotificationProviderError(
      "wecom",
      "INVALID_RECIPIENTS",
      "企业微信接收人包含非法地址",
      false
    )
  }

  // 第一次发送
  let token = await getWecomAccessToken()

  let result = await requestWecomMessage(
    token,
    {
      ...input,
      recipients,
    },
    agentId
  )

  // Token 失效时，刷新后重新发送一次
  if (TOKEN_ERROR_CODES.has(result.errcode)) {
    invalidateWecomAccessToken(token)

    token = await getWecomAccessToken()

    result = await requestWecomMessage(
      token,
      {
        ...input,
        recipients,
      },
      agentId
    )
  }

  if (result.errcode !== 0) {
    throw new NotificationProviderError(
      "wecom",
      String(result.errcode),
      result.errmsg,
      RETRYABLE_ERROR_CODES.has(result.errcode) ||
        TOKEN_ERROR_CODES.has(result.errcode)
    )
  }

const invalidRecipients = [
  ...new Set(
    [result.invaliduser, result.unlicenseduser]
      .flatMap((item) => item?.split("|") ?? [])
      .map((item) => item.trim())
      .filter(Boolean)
  ),
]

  return {
  code: result.errcode,
  message: result.errmsg,
  messageId: result.msgid ?? null,

  invalidRecipients,

  responsePayload: result,
} satisfies NotificationSendResult
}

async function requestWecomMessage(
  token: string,
  input: SendWecomMessageInput,
  agentId: number
) {
  const url = new URL("https://qyapi.weixin.qq.com/cgi-bin/message/send")

  url.searchParams.set("access_token", token)

  console.log("Wecom request URL:", url.toString())
  console.log("Wecom request body:", JSON.stringify({
    touser: input.recipients.join("|"),
    agentid: agentId,
    msgtype: input.messageType,
    [input.messageType]: input.payload,
  }))

  const body = {
    touser: input.recipients.join("|"),
    agentid: agentId,

    msgtype: input.messageType,

    // 动态生成对应的消息体
    [input.messageType]: input.payload,
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  })

  if (!response.ok) {
    throw new NotificationProviderError(
      "wecom",
      `HTTP_${response.status}`,
      `企业微信发送请求失败: ${response.status}`,
      response.status >= 500 || response.status === 429
    )
  }

  return wecomResponseSchema.parse(await response.json())
}
