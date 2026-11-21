import type {
  ParameterThreshold,
  CreateParameterThresholdInput,
  UpdateParameterThresholdInput
} from "./default.schema"

export interface ParameterThresholdRepository {
  find(id: number): Promise<ParameterThreshold | null>

  create(input: CreateParameterThresholdInput): Promise<void>

  update(id: number, input: UpdateParameterThresholdInput): Promise<void>

  delete(id: number): Promise<void>

}
