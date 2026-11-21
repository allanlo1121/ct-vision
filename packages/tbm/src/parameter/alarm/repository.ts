import type {
  ParameterAlarm,
  CreateParameterAlarmInput,
  UpdateParameterAlarmInput,
} from "./schema"

export interface ParameterAlarmRepository {
  findById(id: number): Promise<ParameterAlarm | null>

  findByTbmCode(tbmCode: string): Promise<ParameterAlarm[]>

  findByAssignmentId(assignmentId: string): Promise<ParameterAlarm[]>

  findAll(): Promise<ParameterAlarm[]>

  create(input: CreateParameterAlarmInput): Promise<ParameterAlarm | null>

  update(id: number, input: UpdateParameterAlarmInput): Promise<void>

  delete(id: number): Promise<void>

  // upsert(input: CreateParameterAlarmInput): Promise<void>

  // applyParameterAlarm(input: ApplyParameterAlarmInput): Promise<number | null>
}
