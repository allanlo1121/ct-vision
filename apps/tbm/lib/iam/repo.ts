
import { createClient } from "@workspace/supabase/server"

import { assertNoError } from "@workspace/supabase/errors"
import {
    tunnelAccessScopeSchema,
    type TunnelAccessScope
} from "@workspace/system/iam"



export async function getAccessibleTunnelScope(): Promise<TunnelAccessScope> {
    const supabase = await createClient()

    const { data, error } = await supabase
        .schema("api")
        .rpc("get_accessible_tunnel_scope")

    assertNoError(error)

    return tunnelAccessScopeSchema.parse(data)
}