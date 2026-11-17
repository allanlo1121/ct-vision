import { supabase } from "../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import {
  CreateNotificationEventInput,
} from "@workspace/notification"

export const notificationEventRepository
  = {
  async createIfNotExists(
    input: CreateNotificationEventInput
  ): Promise<boolean> {
    const { data, error } = await supabase
      .schema("system")
      .from("notification_events")
      .upsert(input, {
        onConflict: "dedup_key",
        ignoreDuplicates: true,
      })
      .select("id")
      .maybeSingle()

    assertNoError(error)

    return data !== null
  },
  async existsByDedupKey(
    dedupKey: string
  ): Promise<boolean> {
    const { data, error } = await supabase
      .schema("system")
      .from("notification_events")
      .select("id")
      .eq("dedup_key", dedupKey)
      .limit(1)
      .maybeSingle()

    assertNoError(error)

    return data !== null
  }
}