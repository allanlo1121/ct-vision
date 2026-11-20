import { z } from "zod"


import {
  serialIdSchema,
  isDisabledSchema,
  auditSchema,
  intervalMsSchema,
  remarkSchema
} from "@workspace/shared/schemas"
import { notificatonDedupMode } from "./enum"

import { parameterCodeSchema } from "../enum"
import { parameterBaseSchema } from "../schema"
import { tbmCodeSchema } from "../../enum"


/**
 * 参数阀值基础字段规则
 */
export const notificationPolicyBaseSchema = z.object({

  tbm_code: tbmCodeSchema.nullable(),

  parameter_code: parameterCodeSchema,

  dedup_mode: notificatonDedupMode,
  dedup_window_ms: intervalMsSchema,

  remark: remarkSchema
})


export const notificationPolicySchema = notificationPolicyBaseSchema.safeExtend({
  id: serialIdSchema,
  is_disabled: isDisabledSchema,
  ...auditSchema.shape
})

export const createNotificationPolicySchema =
  notificationPolicyBaseSchema

export const updateNotificationPolicySchema = notificationPolicySchema.omit({
  id: true
})
  .partial()


export type NotificationPolicy = z.infer<typeof notificationPolicySchema>



export type NotificationPolicyBase = z.infer<
  typeof notificationPolicyBaseSchema
>

export type CreateNotificationPolicyInput = z.input<
  typeof createNotificationPolicySchema
>

export type CreateNotificationPolicyOutput = z.output<
  typeof createNotificationPolicySchema
>



export type UpdateNotificationPolicyInput = z.input<
  typeof updateNotificationPolicySchema
>
export type UpdateNotificationPolicyOutput = z.output<
  typeof updateNotificationPolicySchema
>

export type NotificationPolicyFields = keyof z.infer<
  typeof notificationPolicySchema
>

export const createNotificationPolicyDefaults = {
  tbm_code: null,
  parameter_code: "",
  dedup_mode: "calendar_day",
  dedup_window_ms: 3600000,
  remark: null
} satisfies CreateNotificationPolicyInput
























