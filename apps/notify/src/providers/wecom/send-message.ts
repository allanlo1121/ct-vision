import { env } from "../../config/env"

import { wecomApiResponseSchema } from "@workspace/shared"

import { NotificationProviderError } from "../types"

import { WECOM_API_BASE_URL } from "./constants"
import { getWecomAccessToken, invalidateWecomAccessToken } from "./access-token"

import type { WecomSendInput } from "./types"

export async function sendWecomMessage(input: WecomSendInput) {
  async function request(accessToken: string) {
    const url = new URL(`${WECOM_API_BASE_URL}/message/send`)

    url.searchParams.set("access_token", accessToken)

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        safe: 0,
        enable_id_trans: 0,
        enable_duplicate_check: 0,
        duplicate_check_interval: 1800,

        ...input,

        agentid: input.agentid ?? env.WECOM_AGENT_ID,
      }),
      signal: AbortSignal.timeout(env.WECOM_TIMEOUT_MS),
    })

    if (!response.ok) {
      throw new NotificationProviderError(
        "wecom",
        response.status,
        `企业微信请求失败：${response.status}`,
        response.status === 408 ||
          response.status === 429 ||
          response.status >= 500
      )
    }

    return wecomApiResponseSchema.parse(await response.json())
  }

  const accessToken = await getWecomAccessToken()

  let result = await request(accessToken)

  // Token 失效后刷新重试
  if ([40014, 42001].includes(result.errcode)) {
    invalidateWecomAccessToken(accessToken)

    result = await request(await getWecomAccessToken())
  }

  if (result.errcode !== 0) {
    throw new NotificationProviderError(
      "wecom",
      result.errcode,
      result.errmsg ?? "企业微信发送失败",
      result.errcode === -1
    )
  }

  return result
}
