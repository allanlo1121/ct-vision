import type { FastifyPluginAsync } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"

import {
    ApiErrorSchema,
    ApiSuccessSchema,
    apiSuccess,
} from "@workspace/shared"

import {
    tbmAlarmDetailResultSchema,
    getTbmAlarmDetailSchema
} from "@workspace/tbm/parameter"



import { getTbmAlarmDetails }
    from "../../tools/get-tbm-alarm"

export const tbmAlarmRoutes: FastifyPluginAsync = async (app) => {
    const router = app.withTypeProvider<ZodTypeProvider>()

    // 查询时间内的盾构机报警
    router.post(
        "/tbm-alarm",
        {
            schema: {
                operationId: "get_tbm_alarm",
                tags: ["TBM"],
                summary: "查询盾构机施工报警信息,主要是推进参数的报警",
                description:
                    "查询指定时间范围内盾构机推进参数报警,及相关隧道\\工点\\工程项目\\经理部等信息。",
                body: getTbmAlarmDetailSchema,
                response: {
                    200: ApiSuccessSchema(tbmAlarmDetailResultSchema),
                    400: ApiErrorSchema,
                    500: ApiErrorSchema,
                },
            },
        },
        async (request) => {
            const start = performance.now()
            request.log.info(
                {
                    operationId: "get_tbm_alarm",
                    body: request.body,
                },
                "ADP 工具调用开始"
            )
            const data = await getTbmAlarmDetails(request.body)

            request.log.info(
                {
                    operationId: "get_tbm_alarm",
                    durationMs: Math.round(performance.now() - start)
                },
                "ADP 工具调用完成"
            )

            return apiSuccess(data)
        }
    )
}