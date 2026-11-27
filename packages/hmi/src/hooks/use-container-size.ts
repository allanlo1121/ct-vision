"use client"

import { useEffect, useRef, useState } from "react"

export function useContainerSize() {
  const containerRef = useRef<HTMLDivElement>(null)

  const [size, setSize] = useState({
    width: 0,
    height: 0,
  })

  useEffect(() => {
    const element = containerRef.current

    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return

      const { width, height } = entry.contentRect

      setSize({
        width,
        height,
      })
    })

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return {
    ...size,
    containerRef,
    mounted: size.width > 0 && size.height > 0,
  }
}