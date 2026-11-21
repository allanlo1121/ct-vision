import { supabase } from "../../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import type {
  CreateTbmConnectivityInput
} from "@workspace/tbm/runtime"



export const connectivityRepository = {
  async upsert(input: CreateTbmConnectivityInput): Promise<void> {
    // Implement the insert logic here
    const { error } = await supabase
      .schema("tbm")
      .from("connection_status")
      .upsert(input, {
        onConflict: "tbm_code",
      })

    // console.log("TBM Parameter creation error:", error)

    assertNoError(error)
  },
}
