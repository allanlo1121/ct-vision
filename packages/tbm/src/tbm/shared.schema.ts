
import { z } from "zod"

export const tbmCodeSchema = z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "设备编码不能为空")
    .max(50, "设备编码不能超过50个字符")
    .regex(/^[a-z0-9_-]+$/, {
        message: "编码只能包含小写字母、数字、下划线和中划线",
    })

export type TbmCode = z.infer<typeof tbmCodeSchema>