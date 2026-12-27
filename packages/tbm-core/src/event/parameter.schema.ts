
import { z } from "zod"
import {
  uuidSchema,
  ringNoSchema
} from "@workspace/shared/schemas"
import { severitySchema } from "../parameter"
import { dataQualitySchema } from "../parameter"

// export const parameterAlarmPayloadSchema = z.object({
//   // 设备
//   tbm_code: z.string(),
//   tbm_name: z.string(),

//   // 工程信息
//   project_name: z.string(),
//   tunnel_id: uuidSchema,
//   tunnel_name: z.string(),

//   // 参数信息
//   parameter_code: z.string(),
//   parameter_name: z.string(),
//   parameter_unit: z.string().nullable(),
//   severity: severitySchema,
//   // 报警数据
//   alarm_value: z.number(),
//   ring_no: ringNoSchema,
//   chainage: z.number().nullable(),
// })

// export type ParameterAlarmPayload =
//   z.infer<typeof parameterAlarmPayloadSchema>

export const parameterAlarmItemSchema = z.object({
  parameter_code: z.string(),
  parameter_name: z.string(),
  parameter_unit: z.string().nullable(),
  parameter_digits: z.number().int().nonnegative(),

  // 报警等级
  severity: severitySchema,

  // 数据质量等级
  data_quality: dataQualitySchema,

  // 报警值
  alarm_value: z.number(),
})

// 参数报警事件
export const parameterAlarmPayloadSchema = z.object({
  // 设备信息
  tbm_code: z.string(),
  tbm_name: z.string(),

  // 工程信息
  project_name: z.string(),
  tunnel_id: uuidSchema,
  tunnel_name: z.string(),

  // 施工信息
  ring_no: ringNoSchema,
  chainage: z.number().nullable(),

  // 报警参数
  parameters: z.array(parameterAlarmItemSchema).min(1),
})

export type ParameterAlarmItem =
  z.infer<typeof parameterAlarmItemSchema>

export type ParameterAlarmPayload =
  z.infer<typeof parameterAlarmPayloadSchema>