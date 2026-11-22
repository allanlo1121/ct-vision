import type { FastifyPluginAsync } from "fastify"
import { verifyApiKeyHook } from "../../hooks/verify-api-key"

import { ringCompletedRoutes } from "./ring-completed"

export const broadcastRoutes: FastifyPluginAsync = async (app) => {
    app.addHook("onRequest", verifyApiKeyHook)

    app.register(ringCompletedRoutes)
}