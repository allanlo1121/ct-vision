"use client"

import { useCallback, useEffect, useState } from "react"
import type { Layout } from "react-grid-layout"

export function useHmiLayout(
  storageKey: string,
  defaultLayout: Layout
) {
  const [savedLayout, setSavedLayout] = useState<{
    key: string
    layout: Layout
  } | null>(null)

  const [readyKey, setReadyKey] = useState<string | null>(null)

  useEffect(() => {
    let restoredLayout: Layout | null = null

    try {
      const saved = localStorage.getItem(storageKey)

      if (saved) {
        const parsed = JSON.parse(saved)

        if (Array.isArray(parsed)) {
          restoredLayout = parsed
        }
      }
    } catch (error) {
      console.error("Failed to restore HMI layout", error)
    }

    setSavedLayout(
      restoredLayout
        ? { key: storageKey, layout: restoredLayout }
        : null
    )

    setReadyKey(storageKey)
  }, [storageKey])

  const layout =
    savedLayout?.key === storageKey
      ? savedLayout.layout
      : defaultLayout

  const saveLayout = useCallback(
    (nextLayout: Layout) => {
      setSavedLayout({
        key: storageKey,
        layout: nextLayout,
      })

      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify(nextLayout)
        )
      } catch (error) {
        console.error("Failed to save HMI layout", error)
      }
    },
    [storageKey]
  )

  const resetLayout = useCallback(() => {
    setSavedLayout(null)

    try {
      localStorage.removeItem(storageKey)
    } catch (error) {
      console.error("Failed to reset HMI layout", error)
    }
  }, [storageKey])

  return {
    layout,
    saveLayout,
    resetLayout,
    ready: readyKey === storageKey,
  }
}