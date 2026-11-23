
import { z } from "zod"

export const tbmCodeSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "盾构机编码不能为空")
  .max(20, "盾构机编码不能超过20个字符")
  .regex(/^[a-z0-9_-]+$/, {
    message: "编码只能包含小写字母、数字、下划线和中划线",
  })
  .meta({
    title: "盾构机编码",
    description: "盾构机唯一标识编码",
  })

export type TbmCode = z.infer<typeof tbmCodeSchema>



export const tbmStageTypeSchema = z.enum([
  "unknown", // 未知
  "transport", // 运输
  "assembly", // 组装
  "commissioning", // 调试
  "boring", // 掘进施工
  "maintenance", // 维修保养
  "dismantling", // 拆机
])

export type TbmStageType = z.infer<typeof tbmStageTypeSchema>

export const tbmStageTypeLabels: Record<TbmStageType, string> = {
  unknown: "未知",
  transport: "运输",
  assembly: "组装",
  commissioning: "调试",
  boring: "掘进施工",
  maintenance: "维修保养",
  dismantling: "拆机",
}

export const tbmStageTypeOptions = Object.entries(tbmStageTypeLabels).map(
  ([value, label]) => ({
    value,
    label,
  })
)