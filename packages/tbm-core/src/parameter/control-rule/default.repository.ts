import type {
  ParameterControlDefaultRule,
  CreateParameterControlDefaultRuleInput,
  UpdateParameterControlDefaultRuleInput,
} from "./default.schema"

export interface ParameterControlDefaultRuleRepository {
  find(id: number): Promise<ParameterControlDefaultRule | null>

  create(input: CreateParameterControlDefaultRuleInput): Promise<void>

  update(
    id: number,
    input: UpdateParameterControlDefaultRuleInput
  ): Promise<void>

  delete(id: number): Promise<void>
}
