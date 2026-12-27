import { notificationChannelSchema } from "@workspace/shared"

import type {
  NotificationEvent,
} from "@workspace/notification/"

import type {
  CreateNotificationOutboxInput,
} from "@workspace/notification/outbox"

import {
  notificationEventRepository,
  notificationRuleRepository,
  notificationSubscriptionRepository,
  notificationTemplateRepository,
  notificationOutboxRepository,
  employeeContactRepository,
} from "../repositories"

import { resolveNotificationRecipients } from "../utils/resolve-notification-recipient"
import { renderNotificationTemplate } from "../template/render"

type NotificationSkipReason =
  | "no_rules"
  | "no_subscriptions"
  | "no_contacts"
  | "no_recipients"

/**
 * 处理单个通知事件
 *
 * 1. 匹配通知规则
 * 2. 查询规则订阅人员
 * 3. 按规则分组接收人员
 * 4. 批量查询员工联系方式
 * 5. 批量查询通知模板
 * 6. 渲染通知内容
 * 7. 生成 Outbox
 * 8. 标记事件处理完成
 */
export async function processNotificationEvent(
  event: NotificationEvent
): Promise<void> {
  const {
    domain_code,
    event_category_code,
    event_type_code,
    level,
    project_id,
    payload,
  } = event

  const logContext = {
    eventId: event.id,
    projectId: project_id,
    domainCode: domain_code,
    eventCategoryCode: event_category_code,
    eventTypeCode: event_type_code,
  }

  // 正常跳过事件
  const markSkipped = async (
    reason: NotificationSkipReason
  ): Promise<void> => {
    await notificationEventRepository.markProcessed(event.id)

    console.info("通知事件跳过", {
      ...logContext,
      reason,
    })
  }

  try {
    // =========================================
    // 1. 匹配通知规则
    // =========================================

    const rules = await notificationRuleRepository.findRules({
      domain_code,
      event_category_code,
      event_type_code,
      level,
    })

    if (rules.length === 0) {
      await markSkipped("no_rules")
      return
    }

    // =========================================
    // 2. 批量查询规则订阅人员
    // =========================================

    const subscriptions =
      await notificationSubscriptionRepository.findRecipients({
        rule_ids: rules.map((rule) => rule.id),
        project_id,
      })

    if (subscriptions.length === 0) {
      await markSkipped("no_subscriptions")
      return
    }

    // =========================================
    // 3. 按 rule_id 分组订阅员工
    // =========================================

    const ruleEmployeeMap = new Map<number, Set<string>>()

    for (const subscription of subscriptions) {
      let employeeIds = ruleEmployeeMap.get(
        subscription.rule_id
      )

      if (!employeeIds) {
        employeeIds = new Set<string>()

        ruleEmployeeMap.set(
          subscription.rule_id,
          employeeIds
        )
      }

      employeeIds.add(subscription.employee_id)
    }

    // 仅保留存在订阅人员的规则
    const subscribedRules = rules.filter((rule) =>
      ruleEmployeeMap.has(rule.id)
    )

    if (subscribedRules.length === 0) {
      await markSkipped("no_subscriptions")
      return
    }

    // =========================================
    // 4. 批量查询员工联系方式
    // =========================================

    const employeeIds = [
      ...new Set(
        subscriptions.map((item) => item.employee_id)
      ),
    ]

    const employees =
      await employeeContactRepository.findContactsByIds(
        employeeIds
      )

    if (employees.length === 0) {
      await markSkipped("no_contacts")
      return
    }

    // =========================================
    // 5. 批量查询通知模板
    // =========================================

    const templateIds = [
      ...new Set(
        subscribedRules.map((rule) => rule.template_id)
      ),
    ]

    const templates =
      await notificationTemplateRepository.findByIds(
        templateIds
      )

    const templateMap = new Map(
      templates.map((template) => [
        template.id,
        template,
      ])
    )

    // =========================================
    // 6. 构建模板渲染变量
    // =========================================

    const variables = {
      ...payload,
      event_id: event.id,
      domain_code,
      event_category_code,
      event_type_code,
      level,
      project_id,
      occurred_at: event.occurred_at,
    }

    console.log("variables:", variables)

    // =========================================
    // 7. 按规则生成 Outbox
    // =========================================

    const outboxMessages: CreateNotificationOutboxInput[] = []

    for (const rule of subscribedRules) {
      // 7.1 获取当前规则对应的员工
      const ruleEmployeeIds = ruleEmployeeMap.get(rule.id)

      if (!ruleEmployeeIds?.size) {
        continue
      }

      // 7.2 获取当前规则对应的员工联系方式
      const ruleEmployees = employees.filter((employee) =>
        ruleEmployeeIds.has(employee.employee_id)
      )

      if (ruleEmployees.length === 0) {
        continue
      }

      // 7.3 校验通知渠道
      const channel = notificationChannelSchema.parse(
        rule.channel
      )

      // 7.4 解析通知接收地址
      const resolvedRecipients =
        resolveNotificationRecipients(
          ruleEmployees,
          channel
        )

      // 7.5 接收地址去重、排序
      const recipients = [
        ...new Set(
          resolvedRecipients
            .filter((item) => item.channel === channel)
            .map((item) => item.recipient.trim())
            .filter(Boolean)
        ),
      ].sort()

      if (recipients.length === 0) {
        continue
      }

      // 7.6 获取通知模板
      const template = templateMap.get(rule.template_id)

      if (!template || template.is_disabled) {
        throw new Error(
          `通知规则 ${rule.id} 关联的模板不存在或已停用: ${rule.template_id}`
        )
      }

      // 7.7 渲染通知内容
      const renderedPayload = renderNotificationTemplate(
        template.payload_template,
        variables
      )

      // 7.8 生成发送任务
      // 一个 Event + 一个 Rule = 一条 Outbox
      outboxMessages.push({
        event_id: event.id,
        rule_id: rule.id,
        channel,
        message_type_code: rule.message_type_code,
        recipients,
        payload: renderedPayload,
      })
    }

    // =========================================
    // 8. 判断是否存在有效发送任务
    // =========================================

    if (outboxMessages.length === 0) {
      await markSkipped("no_recipients")
      return
    }

    // =========================================
    // 9. 批量写入 Outbox
    // =========================================

    await notificationOutboxRepository.enqueue(
      outboxMessages
    )

    // =========================================
    // 10. 标记事件处理完成
    // =========================================

    await notificationEventRepository.markProcessed(
      event.id
    )

    console.info("通知事件入队完成", {
      ...logContext,
      matchedRuleCount: rules.length,
      subscribedRuleCount: subscribedRules.length,
      outboxCount: outboxMessages.length,
      recipientCount: outboxMessages.reduce(
        (total, item) => total + item.recipients.length,
        0
      ),
    })
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : String(error)

    console.error("通知事件处理失败", {
      ...logContext,
      error: message,
    })

    try {
      await notificationEventRepository.recordFailure(
        event.id,
        message
      )
    } catch (recordError) {
      console.error("通知事件失败记录写入失败", {
        ...logContext,
        error: recordError,
      })
    }
  }
}