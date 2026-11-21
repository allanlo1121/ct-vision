import { TbmParameterValue } from "../types"

export function toNumberOrNull(value: unknown): number | null {
  if (value === undefined || value === null || value === "") {
    return null
  }

  const num = Number(value)

  return Number.isFinite(num) ? num : null
}

// 数值转换：支持 number 和数字字符串
export function toNumber(value: TbmParameterValue | undefined): number | null {
  if (value == null || value === "") return null
  if (typeof value === "boolean") return null

  const num = Number(value)
  return Number.isFinite(num) ? num : null
}

export function toBoolean(value: TbmParameterValue | undefined): boolean | null {
  if (value == null || value === "") return null
  if (typeof value === "boolean") return value

  if (value === 0 || value === "0") return false
  if (value === 1 || value === "1") return true
  return null
}

// 布尔转换：支持 boolean、0/1、"0"/"1"
export function toBooleanNumber(
  value: TbmParameterValue | undefined
): number | null {
  if (typeof value === "boolean") {
    return value ? 1 : 0
  }

  if (value === 0 || value === "0") return 0
  if (value === 1 || value === "1") return 1

  return null
}

export function toNumberFallback(
  ...values: (TbmParameterValue | undefined)[]
): number | null {
  for (const value of values) {
    const num = toNumber(value)
    if (num !== null) return num
  }

  return null
}

// export function formatParameterValue(
//   value: number,
//   digits: number = 2
// ): string {
//   if (!Number.isFinite(value)) return ""

//   return String(Number(value.toFixed(digits)))
// }


export function formatParameterValue(
  value: number,
  digits: number | null | undefined
): number | null {
  if (!Number.isFinite(value)) return null

  const precision = Math.max(
    0,
    Math.min(10, digits ?? 2)
  )

  return Number(value.toFixed(precision))
}

export function roundParameterValue(
  value: number,
  digits: number | null | undefined
): number {
  const precision = Math.max(0, Math.min(10, digits ?? 2))

  return Number(value.toFixed(precision))
}


export function toFiniteNumber(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null
  }

  if (typeof value === "string") {
    const trimmed = value.trim()

    if (!trimmed) return null

    const num = Number(trimmed)
    return Number.isFinite(num) ? num : null
  }

  return null
}