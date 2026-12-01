import { z } from "zod"

import { env } from "../../config/env"
import { WECOM_API_BASE_URL, WECOM_TOKEN_REFRESH_BUFFER_MS } from "./constants"
import { NotificationProviderError } from "../types"

const wecomAccessTokenResponseSchema = z.object({
  errcode: z.number(),
  errmsg: z.string().optional(),
  access_token: z.string().optional(),
  expires_in: z.number().positive().optional(),
})

interface AccessTokenCache {
  token: string
  expiresAt: number
}

let tokenCache: AccessTokenCache | null = null

// 防止并发请求重复获取 Token
let pendingRequest: Promise<string> | null = null

async function fetchAccessToken(): Promise<string> {
  const url = new URL(`${WECOM_API_BASE_URL}/gettoken`)

  url.searchParams.set("corpid", env.WECOM_CORP_ID)
  url.searchParams.set("corpsecret", env.WECOM_CORP_SECRET)

  const response = await fetch(url, {
    method: "GET",
    signal: AbortSignal.timeout(env.WECOM_TIMEOUT_MS),
    cache: "no-store",
  })

  if (!response.ok) {
    throw new NotificationProviderError(
      "wecom",
      response.status,
      `企业微信 Token 获取失败：${response.status}`,
      response.status === 408 ||
        response.status === 429 ||
        response.status >= 500
    )
  }

  const result = wecomAccessTokenResponseSchema.parse(await response.json())

  if (result.errcode !== 0 || !result.access_token || !result.expires_in) {
    throw new NotificationProviderError(
      "wecom",
      result.errcode,
      result.errmsg ?? "企业微信 Token 获取失败",
      result.errcode === -1
    )
  }

  tokenCache = {
    token: result.access_token,
    // 提前刷新
    expiresAt:
      Date.now() +
      Math.max(0, result.expires_in * 1000 - WECOM_TOKEN_REFRESH_BUFFER_MS),
  }

  return tokenCache.token
}

export async function getWecomAccessToken(): Promise<string> {
  if (tokenCache && Date.now() < tokenCache.expiresAt) {
    return tokenCache.token
  }

  if (!pendingRequest) {
    pendingRequest = fetchAccessToken().finally(() => {
      pendingRequest = null
    })
  }

  return pendingRequest
}

export function invalidateWecomAccessToken(token?: string): void {
  if (!token || tokenCache?.token === token) {
    tokenCache = null
  }
}
