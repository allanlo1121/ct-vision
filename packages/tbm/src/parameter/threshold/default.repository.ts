import type {
  ParameterThreshold,
  CreateParameterThresholdInput,
  UpdateParameterThresholdInput,
  ParameterThresholdListItem
} from "./default.schema"




export interface ParameterThresholdRepository {
  findById(id: number): Promise<ParameterThreshold | null>

  findByParameterCode(parameterCode: string): Promise<ParameterThreshold[]>

  // findAll(): Promise<ParameterThreshold[]>

  listBySubsystem(subsystemCode: string | null): Promise<ParameterThresholdListItem[]>

  create(input: CreateParameterThresholdInput): Promise<void>

  update(id: number, input: UpdateParameterThresholdInput): Promise<void>

  delete(id: number): Promise<void>

  upsertMany(
    inputs: CreateParameterThresholdInput[]
  ): Promise<void>
}
