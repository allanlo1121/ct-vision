import { pool } from "../db/pool"

import type {
  CreateTbmConnectivityInput,
} from "@workspace/tbm-core/assignment"



export const connectivityRepository = {
  async upsert(input: CreateTbmConnectivityInput): Promise<void> {
    const {
      tbm_code,
      last_heartbeat_at,
      last_realdata_at,
      last_sampled_at,
    } = input

    await pool.query(
      `
        insert into tbm.connection_status (
          tbm_code,
          last_heartbeat_at,
          last_realdata_at,
          last_sampled_at
        )
        values ($1, $2, $3, $4)
        on conflict (tbm_code)
        do update set
          last_heartbeat_at = greatest(
            connection_status.last_heartbeat_at,
            excluded.last_heartbeat_at
          ),
          last_realdata_at = greatest(
            connection_status.last_realdata_at,
            excluded.last_realdata_at
          ),
          last_sampled_at = greatest(
            connection_status.last_sampled_at,
            excluded.last_sampled_at
          )
      `,
      [
        tbm_code,
        last_heartbeat_at,
        last_realdata_at,
        last_sampled_at,
      ]
    )
  },
}