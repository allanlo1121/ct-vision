
import { Pool } from "pg";
import { env } from "../config/env"

const connectionString = env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is required");
}

export const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
});

pool.on("error", (error) => {
    console.error("PostgreSQL pool error:", error)
})