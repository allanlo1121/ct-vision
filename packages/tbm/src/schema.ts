import { z } from "zod"

import {
  uuidSchema,
  nameSchema,
  masterDataCodeSchema,
  isDisabledSchema,
  auditSchema
} from "@workspace/shared/schemas"

import { tbmCodeSchema } from "./enum"
/**
 * 基础字段规则
 */

export const tbmBaseSchema = z.object({
  code: tbmCodeSchema,

  name: nameSchema.meta({
    title: "盾构机名称",
    description: "盾构机中文名称",
  }),

  tbm_type_code: masterDataCodeSchema.meta({
    title: "盾构机类型",
    description: "盾构机类型，如土压平衡、TBM等",
  }),

  diameter: z.number().nullable().meta({
    title: "盾构机直径",
    description: "盾构机设备直径",
  })

})

export const tbmSchema = tbmBaseSchema.safeExtend({
  device_id: uuidSchema.nullable().meta({
    title: "所属设备ID",
  }),
  is_disabled: isDisabledSchema,
})


export const tbmWithAuditSchema = tbmSchema.safeExtend(auditSchema.shape)

export const createTbmSchema = tbmBaseSchema

export const updateTbmSchema = tbmSchema
  .omit({
    code: true,
  })
  .partial()

export const importTbmSchema = tbmBaseSchema

export type Tbm = z.infer<typeof tbmSchema>

export type TbmBase = z.infer<typeof tbmBaseSchema>

export type TbmWithAudit = z.infer<typeof tbmWithAuditSchema>

export type CreateTbmInput = z.input<typeof createTbmSchema>

export type CreateTbmOutput = z.output<typeof createTbmSchema>

export type ImportTbmInput = z.input<typeof importTbmSchema>
export type ImportTbmOutput = z.output<typeof importTbmSchema>

export type UpdateTbmInput = z.input<typeof updateTbmSchema>
export type UpdateTbmOutput = z.output<typeof updateTbmSchema>

export type TbmFields = keyof z.infer<typeof tbmSchema>
