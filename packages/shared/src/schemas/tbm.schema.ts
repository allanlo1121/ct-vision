import { z } from "zod"
import { masterDataCodeSchema } from "./identifier"
export const tbmCodeSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "设备编码不能为空")
  .max(50, "设备编码不能超过50个字符")
  .regex(/^[a-z0-9_-]+$/, {
    message: "编码只能包含小写字母、数字、下划线和中划线",
  }).meta({ title: "设备编码", description: "设备编码" })

export type TbmCode = z.infer<typeof tbmCodeSchema>



// 报警等级编码
export const severityCodeSchema = masterDataCodeSchema

export type SeverityCode = z.infer<typeof severityCodeSchema>

export const connectivityTypeSchema = z.enum(["heartbeat", "realdata"])

export type ConnectivityType = z.infer<typeof connectivityTypeSchema>

export const connectivityTypeLabels: Record<ConnectivityType, string> = {
  heartbeat: "心跳",
  realdata: "实时数据",
}

export const connectivityStatusSchema = z.enum(["online", "offline"])

export type ConnectivityStatus = z.infer<typeof connectivityStatusSchema>

export const connectivityStatusLabels: Record<ConnectivityStatus, string> = {
  online: "在线",
  offline: "离线",
}
