import type { FastifyError, FastifyReply, FastifyRequest } from "fastify"
import { ZodError } from "zod"

type ErrorWithDetails = Error & {
  code?: string
  statusCode?: number
  validation?: unknown
  details?: unknown
  hint?: string | null
  cause?: unknown
}

// 允许返回给智能体的业务错误
const PUBLIC_ERROR_CODES = new Set([
  "PARAMETER_NOT_FOUND",
  "TBM_NOT_FOUND",
  "ASSIGNMENT_NOT_FOUND",
  "RING_OUT_OF_RANGE",
  "DATA_NOT_READY",
  "TBM_CODES_EMPTY",
  "NOT_FOUND",
  "BAD_REQUEST",
])

function getErrorCause(error: ErrorWithDetails): ErrorWithDetails | null {
  const cause = error.cause

  if (
    cause &&
    typeof cause === "object" &&
    "message" in cause &&
    typeof cause.message === "string"
  ) {
    return cause as ErrorWithDetails
  }

  return null
}

export function errorHandler(
  error: FastifyError | ErrorWithDetails,
  request: FastifyRequest,
  reply: FastifyReply
) {
  const requestId = request.id

  request.log.error({ err: error }, "Request failed")

  // 1. Zod 参数校验错误
  if (error instanceof ZodError) {
    return reply.status(400).send({
      success: false,
      code: "VALIDATION_ERROR",
      message: "请求参数校验失败",
      requestId,
      details: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    })
  }

  // 2. Fastify 自动参数校验
  if ("validation" in error && error.validation) {
    return reply.status(400).send({
      success: false,
      code: "VALIDATION_ERROR",
      message: "请求参数校验失败",
      requestId,
      details: [
        {
          field: "request",
          message: error.message,
        },
      ],
    })
  }

  // 3. 解析被 AppError 包装的原始错误
  const cause = getErrorCause(error)

  const originalCode = cause?.code ?? error.code
  const originalMessage = cause?.message ?? error.message

  // 4. 已知业务错误
  if (
    originalCode === "P0001" &&
    originalMessage === "p_tbm_codes cannot be empty"
  ) {
    return reply.status(400).send({
      success: false,
      code: "TBM_CODES_EMPTY",
      message: "TBM设备编号不能为空，请检查设备查询范围",
      requestId,
    })
  }

  // 5. 参数不存在（当前 RPC 错误）
  const parameterMatch = matchParameterNotFound(originalMessage)

  if (originalCode === "P0001" && parameterMatch) {
    const parameterCode = parameterMatch[1]

    return reply.status(404).send({
      success: false,
      code: "PARAMETER_NOT_FOUND",
      message: `参数不存在: ${parameterCode}`,
      requestId,
      details: {
        parameter_code: parameterCode,
      },
    })
  }

  // 6. 已知业务错误代码
  if (typeof error.code === "string" && PUBLIC_ERROR_CODES.has(error.code)) {
    return reply.status(error.statusCode ?? 400).send({
      success: false,
      code: error.code,
      message: error.message,
      requestId,
    })
  }

  // 7. 数据库及 Supabase 错误
  if (
    error.code === "DATABASE_ERROR" ||
    (typeof originalCode === "string" &&
      (originalCode.startsWith("PGRST") || /^[A-Z0-9]{5}$/.test(originalCode)))
  ) {
    return reply.status(500).send({
      success: false,
      code: "DATABASE_ERROR",
      message: "数据库查询失败，请根据 requestId 检查服务器日志",
      requestId,
    })
  }

  // 8. 其他客户端请求错误
  if (error.statusCode && error.statusCode >= 400 && error.statusCode < 500) {
    return reply.status(error.statusCode).send({
      success: false,
      code: error.code || "BAD_REQUEST",
      message: error.message,
      requestId,
    })
  }

  // 9. 未知异常
  return reply.status(500).send({
    success: false,
    code: "INTERNAL_ERROR",
    message: "服务器内部错误，请根据 requestId 检查服务器日志",
    requestId,
  })
}

function matchParameterNotFound(message: string) {
  return message.match(/^Parameter not found: ([a-zA-Z0-9_]+)$/)
}
