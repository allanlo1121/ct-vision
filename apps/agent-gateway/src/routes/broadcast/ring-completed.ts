// routes/broadcast/ring-completed.ts
import type { FastifyPluginAsync } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"

import {
    ApiErrorSchema,
    ApiSuccessSchema,
    apiSuccess,
} from "@workspace/shared"
import { ringCompletedSchema, ringCompletedResultSchema } from "../../schemas/ring-completed"
import { ringCompleted } from "../../tools/broadcast/ring-completed"


export const ringCompletedRoutes: FastifyPluginAsync = async (app) => {
    const router = app.withTypeProvider<ZodTypeProvider>()

    router.post("/ring-completed", {
        schema: {
            tags: ["Broadcast"],
            summary: "获取环完成统计数据",
            description:
                "查询指定盾构机的环完成统计数据，包括推进各阶段时长、主要参数的指标以及区间信息等。",
            body: ringCompletedSchema,
            response: {
                200: ApiSuccessSchema(ringCompletedResultSchema),
                400: ApiErrorSchema,
                500: ApiErrorSchema,
            },
        },
    },
        async (request) => {
            const start = performance.now()

            request.log.info(
                {
                    operationId: "ring_completed",
                    body: request.body,
                },
                "ADP 工具调用开始"
            )

            const data = await ringCompleted(request.body)

            request.log.info(
                {
                    operationId: "ring_completed",
                    durationMs: Math.round(performance.now() - start),
                },
                "ADP 工具调用完成"
            )

            return apiSuccess(data)
        }
    )
}