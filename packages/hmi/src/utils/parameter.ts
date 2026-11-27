import type { ParameterCode } from "@workspace/tbm-core/parameter"
import type { TbmParameterValues } from "../types"

/**
 * 获取数值型参数
 */
export function getParameterNumber(
  values: TbmParameterValues | null | undefined,
  code: ParameterCode | null | undefined
): number | null {
  if (!code) return null

  const value = values?.[code]

  return typeof value === "number" && Number.isFinite(value) ? value : null
}

/**
 * 根据参数绑定关系批量提取数值型参数
 */
export function bindNumericParameters<
  T extends Record<string, ParameterCode | undefined>,
>(
  values: TbmParameterValues | null | undefined,
  bindings: T
): {
  [K in keyof T]: number | null
} {
  return Object.fromEntries(
    Object.entries(bindings).map(([key, code]) => [
      key,
      getParameterNumber(values, code),
    ])
  ) as {
    [K in keyof T]: number | null
  }
}
