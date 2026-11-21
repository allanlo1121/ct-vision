import { z } from "zod"
import {
  nameSchema,
  codeSchema,
  isDisabledSchema,
  auditSchema,
  sortOrderSchema,

  positiveIntSchema
} from "@workspace/shared/schemas"

import { parameterCodeSchema, parameterDataTypeSchema, } from "./enum"
/**
 * 基础字段规则
 */
export const parameterBaseSchema = z.object({
  code: parameterCodeSchema,

  subsystem_code: codeSchema.meta({
    title: "子系统",
    description: "主数据-子系统-SUBSYSTEM-XXXX",
  }),
  name: nameSchema.meta({
    title: "工点名称",
    description: "工点的名称",
  }),

  data_type: parameterDataTypeSchema,

  digits: z
    .number()
    .int({ message: "小数位数必须为整数" })
    .min(0, { message: "小数位数不能小于0" })
    .nullable()
    .meta({
      title: "小数位数",
      description: "数据的小数位数",
    }),

  unit: z.string().max(50, { message: "单位最多50个字符" }).nullable().meta({
    title: "单位",
    description: "数据的单位",
  }),

  min_change_value: z.number().min(0, { message: "最小变化值必须大于0" }).meta({
    title: "最小变化值",
    description: "参数的最小变化值，必须大于0",
  }),

  max_report_interval_ms: positiveIntSchema.meta({
    title: "最大上报间隔(ms)",
    description: "参数的最大上报间隔，单位为毫秒",
  }),

  description: z.string().max(200, { message: "描述最多200个字符" }).nullable().meta({
    title: "描述",
    description: "参数的描述",
  }),


})

export const parameterSchema = parameterBaseSchema.safeExtend({
  is_realdata_enabled: z.boolean().meta({
    title: "是否启用实时数据",
    description: "参数是否启用实时数据",
  }),

  is_alarm_enabled: z.boolean().meta({
    title: "是否启用报警",
    description: "参数是否启用报警",
  }),

  is_report_enabled: z.boolean().meta({
    title: "是否启用报表",
    description: "参数是否启用报表",
  }),

  is_disabled: isDisabledSchema,

  sort_order: sortOrderSchema
})

export const parameterWithAuditSchema = parameterSchema.safeExtend({
  ...auditSchema.shape
})

export const createParameterSchema = parameterSchema
  .omit({
    is_disabled: true,
  })
  .partial({
    digits: true,
    unit: true,
  })

export const updateParameterSchema = parameterSchema
  .omit({
    code: true,
  })
  .partial()

export const importParameterSchema = parameterSchema.omit({
  code: true,
  subsystem_code: true
})

export type Parameter = z.infer<typeof parameterSchema>

export type ParameterBase = z.infer<typeof parameterBaseSchema>

export type ParameterWithAudit = z.infer<typeof parameterWithAuditSchema>

export type CreateParameterInput = z.input<typeof createParameterSchema>

export type CreateParameterOutput = z.output<typeof createParameterSchema>

export type ImportParameterInput = z.input<typeof importParameterSchema>
export type ImportParameterOutput = z.output<typeof importParameterSchema>

export type UpdateParameterInput = z.input<typeof updateParameterSchema>
export type UpdateParameterOutput = z.output<typeof updateParameterSchema>

export type ParameterFields = keyof z.infer<typeof parameterSchema>


export const createParameterDefaults = {
  code: "s123456789",
  subsystem_code: "s01",
  name: "XXXX",
  data_type: "double",
  digits: 2,
  unit: "单位",
  min_change_value: 0,
  max_report_interval_ms: 1000,
  description: "参数描述",
  is_realdata_enabled: false,
  is_alarm_enabled: false,
  is_report_enabled: false,
  sort_order: 0,
} satisfies CreateParameterInput
