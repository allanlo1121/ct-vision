import { createClient } from "@workspace/supabase/server"

import { assertNoError } from "@workspace/supabase/errors"

import type { MenuRepository } from "@workspace/system/menu"

export const menuRepository: Pick<MenuRepository, "findByAppCode"> = {
  async findByAppCode(appCode) {
    const supabase = await createClient()

    const { data, error } = await supabase
      .schema("system")
      .from("menus")
      .select("*")
      .eq("app_code", appCode)
      .eq("is_visible", true)
      .eq("is_disabled", false)
      .order("sort_order")

    assertNoError(error)

    return data ?? []
  },
}
