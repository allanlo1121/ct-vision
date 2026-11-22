import type { FastifyPluginAsync } from "fastify"

import { verifyApiKeyHook } from "../../hooks/verify-api-key"

import { assignmentRoutes } from "./assignment"

import { ringRecordRoutes } from "./ring-record"

export const tbmQueryRoutes: FastifyPluginAsync = async (app) => {
    app.addHook("onRequest", verifyApiKeyHook)

    app.register(assignmentRoutes)
    app.register(ringRecordRoutes)
}