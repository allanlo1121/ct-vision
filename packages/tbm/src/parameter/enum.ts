// 控制规则严重性等级
import { z } from "zod"

export const severitySchema = z.literal([1, 2, 3])

export type Severity = z.infer<typeof severitySchema>

export const severityLabels = {
  1: "低",
  2: "中",
  3: "高",
} as const satisfies Record<Severity, string>

export const severityOptions = [...severitySchema.values].map(
  (value) => ({
    value,
    label: severityLabels[value],
  })
)

// DataTable 筛选使用：字符串类型
export const severityFilterOptions = severityOptions.map(
  (option) => ({
    ...option,
    value: String(option.value),
  })
)