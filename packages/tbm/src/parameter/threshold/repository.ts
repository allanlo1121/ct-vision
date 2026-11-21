
import type {
  AssignmentParameterThreshold,
  CreateAssignmentParameterThresholdInput,
  UpdateAssignmentParameterThresholdInput,
  AssignmentParameterThresholdListItem,
  ImportAssignmentParameterThresholdInput,
  TbmThresholdRuleListItem
} from "./schemas"


export interface AssignmentParameterThresholdRepository {
  findById(id: number): Promise<AssignmentParameterThreshold | null>

  findByTbmParameterId(
    tbmParameterId: number
  ): Promise<AssignmentParameterThreshold[]>

  listBySubsystem(
    assignmentId: string,
    subsystemCode: string | null
  ): Promise<AssignmentParameterThresholdListItem[]>

  findByTbmCodes(tbmCodes: string[]): Promise<TbmThresholdRuleListItem[]>

  findAll(): Promise<AssignmentParameterThreshold[]>

  create(input: CreateAssignmentParameterThresholdInput): Promise<void>

  update(id: number, input: UpdateAssignmentParameterThresholdInput): Promise<void>

  delete(id: number): Promise<void>

  import(
    assignmentId: string,
    rows: ImportAssignmentParameterThresholdInput[]
  ): Promise<number>
}
