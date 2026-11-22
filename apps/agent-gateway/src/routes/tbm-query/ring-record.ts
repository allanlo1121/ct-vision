import type { FastifyPluginAsync } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"

import {
    ApiErrorSchema,
    ApiSuccessSchema,
    apiSuccess,
} from "@workspace/shared"


import { ringRecordResultSchema } from "../../schemas/ring"
import { getRingRecords } from "../../tools/tbm-query/get-ring-record"
import { getRingRecordsSchema } from "../../schemas/ring"

export const ringRecordRoutes: FastifyPluginAsync = async (app) => {
    const router = app.withTypeProvider<ZodTypeProvider>()

    // 统计完成环阶段记录
    router.post(
        "/ring",
        {
            schema: {
                operationId: "get_ring",
                tags: ["TBM Query"],
                summary: "查询盾构机施工每环时长,或者每环掘进状态时长",
                description:
                    "查询指定时间范围内实际出现的环号时长或者施工各阶段时长。",
                body: getRingRecordsSchema,
                response: {
                    200: ApiSuccessSchema(ringRecordResultSchema),
                    400: ApiErrorSchema,
                    500: ApiErrorSchema,
                },
            },
        },
        async (request) => {
            const start = performance.now()
            request.log.info(
                {
                    operationId: "get_ring",
                    body: request.body,
                },
                "ADP 工具调用开始"
            )
            const data = await getRingRecords(request.body)

            request.log.info(
                {
                    operationId: "get_ring",
                    durationMs: Math.round(performance.now() - start),
                    body: request.body
                },
                "ADP 工具调用完成"
            )


            return apiSuccess(data)
        }
    )
}