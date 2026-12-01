import { z } from "zod"

import { codeSchema, descriptionSchema, nameSchema, sortOrderSchema, isDisabledSchema, notificationEventLevelSchema } from "@workspace/shared"

/**
 * 通知事件业务来源 Schema
 *
 * 对应数据库中的完整菜单实体
 * 不在这里设置创建默认值
 */
export const notificationDomainSchema = z.object({
    code: codeSchema,
    name: nameSchema,
    description: descriptionSchema,
    sort_order: sortOrderSchema,
    is_disabled: isDisabledSchema
})

export type NotificationDomain = z.infer<typeof notificationDomainSchema>


export const createNotificationDomainSchema = notificationDomainSchema.extend({
    is_disabled: isDisabledSchema.default(false),
})

export type CreateNotificationDomainInput =
    z.input<typeof createNotificationDomainSchema>

export type CreateNotificationDomainOutput =
    z.output<typeof createNotificationDomainSchema>

export const updateNotificationDomainSchema = notificationDomainSchema.omit({
    code: true
})

export type UpdateNotificationDomainInput =
    z.input<typeof updateNotificationDomainSchema>

export type UpdateNotificationDomainOutput =
    z.output<typeof updateNotificationDomainSchema>


/**
 * 通知事件类型 Schema
 *
 * 对应数据库中的完整菜单实体
 * 不在这里设置创建默认值
 */

export const notificationEventCategorySchema = z.object({
    code: codeSchema,
    name: nameSchema,
    description: descriptionSchema,
    default_level: notificationEventLevelSchema,
    sort_order: sortOrderSchema,
    is_disabled: isDisabledSchema
})

export type NotificationEventCategory = z.infer<typeof notificationEventCategorySchema>


export const createNotificationEventCategorySchema = notificationEventCategorySchema.extend({
    is_disabled: isDisabledSchema.default(false),
})

export type CreateNotificationEventCategoryInput =
    z.input<typeof createNotificationEventCategorySchema>

export type CreateNotificationEventCategoryOutput =
    z.output<typeof createNotificationEventCategorySchema>

export const updateNotificationEventCategorySchema = notificationEventCategorySchema.omit({
    code: true
})

export type UpdateNotificationEventCategoryInput =
    z.input<typeof updateNotificationEventCategorySchema>

export type UpdateNotificationEventCategoryOutput =
    z.output<typeof updateNotificationEventCategorySchema>



/**
 * 通知事件类型 Schema
 *
 * 对应数据库中的完整菜单实体
 * 不在这里设置创建默认值
 */

export const notificationEventTypeSchema = z.object({
    code: codeSchema,
    name: nameSchema,
    description: descriptionSchema,
    default_level: notificationEventLevelSchema,
    sort_order: sortOrderSchema,
    is_disabled: isDisabledSchema
})


export type NotificationEventType = z.infer<typeof notificationEventTypeSchema>


export const createNotificationEventTypeSchema = notificationEventTypeSchema.extend({
    is_disabled: isDisabledSchema.default(false),
})

export type CreateNotificationEventTypeInput =
    z.input<typeof createNotificationEventTypeSchema>

export type CreateNotificationEventTypeOutput =
    z.output<typeof createNotificationEventTypeSchema>

export const updateNotificationEventTypeSchema = notificationEventTypeSchema.omit({
    code: true
})

export type UpdateNotificationEventTypeInput =
    z.input<typeof updateNotificationEventTypeSchema>

export type UpdateNotificationEventTypeOutput =
    z.output<typeof updateNotificationEventTypeSchema>