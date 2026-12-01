import { formatDateTime } from "@workspace/shared/utils"
import { notificationChannelSchema } from "@workspace/shared"

import { CreateNotificationOutboxInput } from "@workspace/notification/outbox"

import {
  notificationEventRepository,
  notificationRuleRepository,
  notificationSubcriptionRepository,
  notificationTemplateRepository,
  notificationOutboxRepository,
  employeeContactRepository,
} from "../repositories"

import { resolveNotificationRecipients } from "../utils/resolve-notification-recipient"
import { renderNotificationTemplate } from "../template/render"

type NotificationSkipReason =
  | "no_project"
  | "no_rules"
  | "no_subscriptions"
  | "no_contacts"
  | "no_available_template"
  | "no_recipients"

export async function processNotificationEvents(): Promise<void> {
  const events = await notificationEventRepository.findPending(10)

  for (const event of events) {
    const {
      source_type_code,
      event_type_code,
      level,
      project_id,
      payload,
      occurred_at,
    } = event

    // 统一处理正常跳过的事件
    const markSkipped = async (
      reason: NotificationSkipReason
    ): Promise<void> => {
      await notificationEventRepository.markProcessed(event.id)

      console.info("通知事件跳过", {
        eventId: event.id,
        projectId: project_id,
        sourceType: source_type_code,
        eventType: event_type_code,
        reason,
      })
    }

    try {
      // 1. 校验项目
      if (!project_id) {
        await markSkipped("no_project")
        continue
      }

      // 2. 匹配通知规则
      const rules = await notificationRuleRepository.findRules({
        source_type_code,
        event_type_code,
        level,
      })

      if (rules.length === 0) {
        await markSkipped("no_rules")
        continue
      }

      // 3. 查询订阅人员
      const subscriptions =
        await notificationSubcriptionRepository.findRecipients({
          source_type_code,
          event_type_code,
          project_id,
          level,
        })

      if (subscriptions.length === 0) {
        await markSkipped("no_subscriptions")
        continue
      }

      // 4. 获取员工联系方式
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
        continue
      }

      // 5. 构建模板变量
      const variables = {
        ...payload,
        occurred_at: formatDateTime(
          occurred_at,
          "yyyy年MM月dd日 HH:mm:ss"
        ),
      }

      const outboxMessages: CreateNotificationOutboxInput[] = []

      let availableTemplateCount = 0

      // 6. 按通知规则生成批量发送任务
      for (const rule of rules) {
        const template =
          await notificationTemplateRepository.find(
            rule.template_id
          )

        if (!template || template.is_disabled) {
          continue
        }

        availableTemplateCount++

        // 6.1 校验通知渠道
        const channelResult =
          notificationChannelSchema.safeParse(
            template.channel
          )

        if (!channelResult.success) {
          throw new Error(
            `不支持的通知渠道：${template.channel}`
          )
        }

        const channel = channelResult.data

        // 6.2 解析接收人员
        const resolvedRecipients =
          resolveNotificationRecipients(
            employees,
            channel
          )

        // 提取接收地址、去重、排序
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

        // 6.3 渲染通知标题
        const title = renderNotificationTemplate(
          template.title_template ?? "",
          variables
        )

        // 6.4 渲染通知内容
        const content = renderNotificationTemplate(
          template.body_template,
          variables
        ).replace(/\r\n/g, "\n")

        // 6.5 生成批量任务去重键
        const dedupKey = [
          event.id,
          rule.id,
          channel,
        ].join(":")

        // 6.6 同一规则的所有接收人员合并为一条任务
        outboxMessages.push({
          event_id: event.id,
          rule_id: rule.id,
          channel,
          recipients,
          title,
          content,
          dedup_key: dedupKey,
        })
      }

      // 7. 判断是否存在有效通知任务
      if (outboxMessages.length === 0) {
        await markSkipped(
          availableTemplateCount === 0
            ? "no_available_template"
            : "no_recipients"
        )

        continue
      }

      // 8. 批量写入 Outbox
      await notificationOutboxRepository.enqueue(
        outboxMessages
      )

      // 9. 标记事件已处理
      await notificationEventRepository.markProcessed(
        event.id
      )

      console.info("通知事件入队完成", {
        eventId: event.id,
        projectId: project_id,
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
        eventId: event.id,
        error: message,
      })

      try {
        await notificationEventRepository.recordFailure(
          event.id,
          message
        )
      } catch (recordError) {
        console.error("通知事件失败记录写入失败", {
          eventId: event.id,
          error: recordError,
        })
      }
    }
  }
}