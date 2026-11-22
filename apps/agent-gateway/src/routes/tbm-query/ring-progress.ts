import type { FastifyPluginAsync } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"

import {
    ApiErrorSchema,
    ApiSuccessSchema,
    apiSuccess,
} from "@workspace/shared"

import {
    getRingProgressSchema,
    ringProgressResultSchema,
} from "@workspace/tbm/assignment"

import { getRingProgress }
    from "../../tools/get-ring-progress"

export const ringProgressRoutes: FastifyPluginAsync = async (app) => {
    const router = app.withTypeProvider<ZodTypeProvider>()

    // 统计完成环数
    router.post(
        "/ring-progress",
        {
            schema: {
                operationId: "get_ring_progress",
                tags: ["TBM"],
                summary: "查询盾构机环号",
                description:
                    "查询指定时间范围内实际出现的环号数组、最小环号、最大环号及环号跨度。不代表实际完成环数。",
                body: getRingProgressSchema,
                response: {
                    200: ApiSuccessSchema(ringProgressResultSchema),
                    400: ApiErrorSchema,
                    500: ApiErrorSchema,
                },
            },
        },
        async (request) => {
            const start = performance.now()
            request.log.info(
                {
                    operationId: "get_ring_progress",
                    body: request.body,
                },
                "ADP 工具调用开始"
            )
            const data = await getRingProgress(request.body)

            request.log.info(
                {
                    operationId: "get_ring_progress",
                    durationMs: Math.round(performance.now() - start)
                },
                "ADP 工具调用完成"
            )
            return apiSuccess(data)
        }
    )
}