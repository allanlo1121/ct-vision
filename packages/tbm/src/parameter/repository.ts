import type {
  Parameter,
  ParameterWithAudit,
  CreateParameterInput,
  UpdateParameterInput,
  ImportParameterInput,
} from "./schema"

export interface ParameterRepository {
  findByCode(code: string): Promise<Parameter | null>

  findAll(subsystemCode: string | null): Promise<Parameter[]>

  findBySubsystemCode(subsystemCode: string | null): Promise<ParameterWithAudit[]>

  create(input: CreateParameterInput): Promise<void>

  update(code: string, input: UpdateParameterInput): Promise<void>

  updateMany(codes: string[], input: UpdateParameterInput): Promise<void>

  delete(code: string): Promise<void>
}
