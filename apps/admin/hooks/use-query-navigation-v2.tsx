"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"

type QueryValue = string | number | boolean | null | undefined

type NavigateOptions = {
  replace?: boolean
  resetPage?: boolean
  scroll?: boolean
}

export function useQueryNavigation() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function navigate(
    updates: Record<string, QueryValue>,
    options: NavigateOptions = {}
  ) {
    const { replace = false, resetPage = true, scroll = false } = options

    const params = new URLSearchParams(searchParams.toString())

    for (const [key, value] of Object.entries(updates)) {
      if (value == null) {
        params.delete(key)
      } else {
        params.set(key, String(value))
      }
    }

    // 查询条件变化时重置分页
    if (resetPage) {
      params.delete("page")
    }

    const query = params.toString()
    const url = query ? `${pathname}?${query}` : pathname

    if (replace) {
      router.replace(url, { scroll })
    } else {
      router.push(url, { scroll })
    }
  }

  return {
    navigate,
    searchParams,
  }
}
