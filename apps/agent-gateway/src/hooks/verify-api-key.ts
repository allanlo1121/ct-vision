import { timingSafeEqual } from "node:crypto"
import type {
    FastifyRequest,
    FastifyReply,
} from "fastify"

// 验证 API Key
function verifyApiKey(token: string | undefined): boolean {
    const expectedKey = process.env.AGENT_API_KEY

    if (!expectedKey || !token) {
        return false
    }

    const expected = Buffer.from(expectedKey)
    const actual = Buffer.from(token)

    if (expected.length !== actual.length) {
        return false
    }

    return timingSafeEqual(expected, actual)
}

// Fastify 认证 Hook
export async function verifyApiKeyHook(
    request: FastifyRequest,
    reply: FastifyReply
) {
    const token = request.headers["x-api-key"]

    if (
        typeof token !== "string" ||
        !verifyApiKey(token)
    ) {
        return reply.code(401).send({
            success: false,
            message: "Unauthorized",
        })
    }
}