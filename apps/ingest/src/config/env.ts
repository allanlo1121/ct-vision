import { z } from "zod"

const envSchema = z.object({
    // MQTT
    MQTT_URL: z.url(),
    MQTT_USERNAME: z.string().min(1),
    MQTT_PASSWORD: z.string().min(1),

    // PostgreSQL
    DATABASE_URL: z.url(),

    // Runtime
    RUNTIME_PERSIST_INTERVAL_MS: z.coerce
        .number()
        .int()
        .positive()
        .default(30_000),
})

const result = envSchema.safeParse(process.env)

if (!result.success) {
    console.error(
        "Invalid environment configuration:",
        z.flattenError(result.error).fieldErrors
    )

    process.exit(1)
}

export const env = result.data

export type Env = z.infer<typeof envSchema>