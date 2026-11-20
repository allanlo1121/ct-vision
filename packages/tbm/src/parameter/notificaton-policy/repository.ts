import type {
  NotificationPolicy,
  CreateNotificationPolicyInput,
  UpdateNotificationPolicyInput,
} from "./schema"




export interface NotificationPolicyRepository {
  find(id: number): Promise<NotificationPolicy | null>

  create(input: CreateNotificationPolicyInput): Promise<void>

  update(id: number, input: UpdateNotificationPolicyInput): Promise<void>

  delete(id: number): Promise<void>
}
