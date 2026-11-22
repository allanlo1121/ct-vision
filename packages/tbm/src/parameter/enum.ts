// 控制规则严重性等级
import { z } from "zod"

export const severityValues = [1, 2, 3] as const

export const severitySchema = z.literal(severityValues)

export type Severity = z.infer<typeof severitySchema>

export const severityLabels = {
  1: "低",
  2: "中",
  3: "高",
} as const satisfies Record<Severity, string>

export const severityOptions = severityValues.map((value) => ({
  value,
  label: severityLabels[value],
}))


export const severityFilterOptions = severityValues.map((value) => ({
  value: String(value),
  label: severityLabels[value],
}))

// TBM 子系统 参数编码
export const subsystemCodeSchema = z
  .string()
  .regex(/^[a-z]\d{2}$/, "子系统编码必须为1位小写字母加2位数字")
  .describe("子系统编码")

export type SubsystemCode = z.infer<typeof subsystemCodeSchema>

// TBM 参数编码
export const parameterCodeSchema = z
  .string()
  .regex(
    /^[a-z]\d{9}$/,
    "参数编码必须为1位小写字母加9位数字，如 s100100008"
  )
  .describe("盾构机参数编码")

export type ParameterCode = z.infer<typeof parameterCodeSchema>


export const parameterDataTypeSchema = z.enum([
  "boolean",
  "double",
  "integer"
])

export type ParameterDataType = z.infer<
  typeof parameterDataTypeSchema
>

export const parameterDataTypeLabels: Record<
  ParameterDataType,
  string
> = {
  boolean: "布尔值",
  double: "浮点小数",
  integer: "整数"
}

export const parameterDataTypeOptions =
  parameterDataTypeSchema.options.map((value) => ({
    value,
    label: parameterDataTypeLabels[value],
  }))