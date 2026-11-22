import type { FastifyPluginAsync } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"

import {
    ApiErrorSchema,
    ApiSuccessSchema,
    apiSuccess,
} from "@workspace/shared"

import {
    tbmAssignmentResultSchema,
    getTbmAssignmentSchema,
} from "../../schemas/assignment"

import { getTbmAssignmentDetails } from "../../tools/tbm-query/get-tbm-assignment"

export const assignmentRoutes: FastifyPluginAsync = async (app) => {
    const router = app.withTypeProvider<ZodTypeProvider>()

    router.post(
        "/assignment",
        {
            schema: {
                operationId: "get_tbm_assignment",
                tags: ["TBM-Query"],
                summary: "查询盾构机施工隧道相关信息",
                description:
                    "查询指定时间范围内正在施工的盾构机，以及相关隧道、工点、工程项目、经理部等信息。",
                body: getTbmAssignmentSchema,
                response: {
                    200: ApiSuccessSchema(tbmAssignmentResultSchema),
                    400: ApiErrorSchema,
                    500: ApiErrorSchema,
                },
            },
        },
        async (request) => {
            const start = performance.now()

            request.log.info(
                {
                    operationId: "get_tbm_assignment",
                    body: request.body,
                },
                "ADP 工具调用开始"
            )

            const data = await getTbmAssignmentDetails(request.body)

            request.log.info(
                {
                    operationId: "get_tbm_assignment",
                    durationMs: Math.round(performance.now() - start),
                },
                "ADP 工具调用完成"
            )

            return apiSuccess(data)
        }
    )
}