import type {
    NotificationDomain,
    CreateNotificationDomainInput,
    UpdateNotificationDomainInput

} from "./base.schemas"


export interface NotificationDomainRepository {
    findByCode(code: string): Promise<NotificationDomain | null>

    findAll(): Promise<NotificationDomain[]>


    create(input: CreateNotificationDomainInput): Promise<void>

    update(
        code: string,
        input: UpdateNotificationDomainInput
    ): Promise<void>

    delete(code: string): Promise<void>

    setDisabled(
        code: string,
        isDisabled: boolean
    ): Promise<void>
}



import type {
    NotificationEventType,
    CreateNotificationEventTypeInput,
    UpdateNotificationEventTypeInput

} from "./base.schemas"


export interface NotificationEventTypeRepository {
    findByCode(code: string): Promise<NotificationEventType | null>

    findAll(): Promise<NotificationEventType[]>

    create(input: CreateNotificationEventTypeInput): Promise<void>

    update(
        code: string,
        input: UpdateNotificationEventTypeInput
    ): Promise<void>

    delete(code: string): Promise<void>

    setDisabled(
        code: string,
        isDisabled: boolean
    ): Promise<void>
}
