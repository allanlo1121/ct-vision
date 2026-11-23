import { z } from "zod"

import {
  tbmBaseSchema,
  tbmCodeSchema,
} from "@workspace/tbm-core"

import {
  tbmAssignmentBaseSchema,
} from "@workspace/tbm-core/assignment"

import {
  tunnelBaseSchema,
} from "@workspace/proj/tunnel"
import {
  projectBaseSchema,
} from "@workspace/proj/project"

import {
  engineeringUnitBaseSchema,
} from "@workspace/proj/unit"
import { ApiSuccessSchema, dateSchema, uuidSchema } from "@workspace/shared/schemas"

export const tbmAssignmentAgentSchema =
  tbmAssignmentBaseSchema
    .omit({
      remark: true,
      tbm_code: true,
      tunnel_id: true,
    })
    .safeExtend({
      id: uuidSchema.describe("分配记录ID,assignment ID"),
      tbm: tbmBaseSchema.pick({
        code: true,
        name: true,
      }).describe("盾构机信息"),

      tunnel: tunnelBaseSchema.pick({
        id: true,
        name: true,
        full_name: true,
        start_ring: true,
        end_ring: true,
        start_chainage: true,
        end_chainage: true,
      }).describe("施工隧道信息"),

      engineering_unit: engineeringUnitBaseSchema.pick({
        id: true,
        name: true,
        full_name: true,
      }).describe("所属工点信息"),

      project: projectBaseSchema.pick({
        id: true,
        name: true,
        full_name: true,
      }).describe("所属工程项目信息"),
    })

export const tbmAssignmentAgentResultSchema =
  z.array(tbmAssignmentAgentSchema)

export type TbmAssignmentAgent =
  z.infer<typeof tbmAssignmentAgentSchema>


export const getTbmAssignmentSchema = z
  .object({
    tbmCodes: z.array(tbmCodeSchema)
      .optional()
      .describe("盾构机编码列表，不传或空数组表示查询全部盾构机"),

    startDate: dateSchema
      .optional()
      .describe("查询开始日期，格式YYYY-MM-DD；仅传一个日期时查询该日；两个日期都不传时查询今天"),

    endDate: dateSchema
      .optional()
      .describe("查询结束日期，格式YYYY-MM-DD，包含当日；仅传一个日期时查询该日"),
  })
  .refine(
    (data) =>
      !data.startDate ||
      !data.endDate ||
      data.startDate <= data.endDate,
    {
      path: ["endDate"],
      message: "结束日期不能早于开始日期",
    }
  )


export const tbmAssignmentResultSchema = z.object({
  period: z.object({
    startDate: z.string().describe("返回开始日期"),
    endDate: z.string().nullable().describe("返回结束日期"),
  }).describe("返回查询日期范围"),
  total: z.number().int().describe(""),
  items: z.array(tbmAssignmentAgentSchema).describe("返回细目"),
})

export type GetTbmAssignmentInput =
  z.input<typeof getTbmAssignmentSchema>

// 解析后的输入类型：tbmCodes 一定是数组
export type GetTbmAssignmentParams =
  z.output<typeof getTbmAssignmentSchema>

export type TbmAssignmentItem =
  z.infer<typeof tbmAssignmentAgentSchema>

export type TbmAssignmentResult =
  z.infer<typeof tbmAssignmentResultSchema>

export const TbmAssignmentResponseSchema =
  ApiSuccessSchema(tbmAssignmentResultSchema)