import { supabase } from "../db/supabase"
import { assertNoError } from "@workspace/supabase/errors"
import {
  notificationSubscriptionSchema,
  type NotificationSubscriptionRepository,
  CreateNotificationSubscriptionInput,
  NotificationSubscription,
  FindNotificationRecipientsInput,
} from "@workspace/notification/rule"

export const notificationSubscriptionRepository: NotificationSubscriptionRepository =
  {
    async find(id: number) {
      const { data, error } = await supabase
        .schema("notification")
        .from("subscriptions")
        .select("*")
        .eq("id", id)
        .maybeSingle()

      assertNoError(error)

      return data ? notificationSubscriptionSchema.parse(data) : null
    },
    async findByEmployeeId(
      employeeId: string
    ): Promise<NotificationSubscription[]> {
      const { data, error } = await supabase
        .schema("notification")
        .from("subscriptions")
        .select("*")
        .eq("employee_id", employeeId)

      assertNoError(error)

      return data ? notificationSubscriptionSchema.array().parse(data) : []
    },

    async findRecipients(
      input: FindNotificationRecipientsInput
    ): Promise<NotificationSubscription[]> {
      if (input.rule_ids.length === 0) {
        return []
      }

      let query = supabase
        .schema("notification")
        .from("subscriptions")
        .select("*")
        .in("rule_id", input.rule_ids)
        .eq("is_disabled", false)

      // 匹配指定项目及所有项目的订阅
      if (input.project_id !== null) {
        query = query.or(`project_id.eq.${input.project_id},project_id.is.null`)
      } else {
        query = query.is("project_id", null)
      }

      const { data, error } = await query

      assertNoError(error)

      return notificationSubscriptionSchema.array().parse(data ?? [])
    },

    async findAll() {
      const { data, error } = await supabase
        .schema("notification")
        .from("subscriptions")
        .select("*")

      assertNoError(error)

      return notificationSubscriptionSchema.array().parse(data) ?? []
    },
    async create(input: CreateNotificationSubscriptionInput) {
      // console.log("CreateNotificationSubcriptionInput", input)
      const { data, error } = await supabase
        .schema("notification")
        .from("subscriptions")
        .insert(input)
        .select("*")
        .maybeSingle()

      // console.log(data, error)

      assertNoError(error)
    },
    async update(id, input) {
      const { error } = await supabase
        .schema("notification")
        .from("subscriptions")
        .update(input)
        .eq("id", id)
        .select("*")
        .maybeSingle()

      assertNoError(error)
    },
    async delete(id) {
      const { error } = await supabase
        .schema("notification")
        .from("subscriptions")
        .delete()
        .eq("id", id)

      assertNoError(error)
    },
    async setDisabled(id, isDisabled) {
      const { error } = await supabase
        .schema("notification")
        .from("subscriptions")
        .update({ is_disabled: isDisabled })
        .eq("id", id)

      assertNoError(error)
    },
  }
