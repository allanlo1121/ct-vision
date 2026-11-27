"use client"

import { useEffect, useState } from "react"

import type { TbmParameterValues } from "@workspace/hmi/types"

import { createMockThrustData } from "./mock-data"

export function useMockThrustData(
  intervalMs = 10000,
  enabled = true
): TbmParameterValues {
  const [values, setValues] = useState<TbmParameterValues>({})

  useEffect(() => {
    if (!enabled) return

    // 异步生成第一次模拟数据
    const initialTimer = setTimeout(() => {
      setValues(createMockThrustData())
    }, 0)

    // 定时更新模拟数据
    const timer = setInterval(() => {
      setValues(createMockThrustData())
    }, intervalMs)

    // 清除定时器
    return () => {
      clearTimeout(initialTimer)
      clearInterval(timer)
    }
  }, [intervalMs, enabled])

  return values
}
