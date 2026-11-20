import type {
  AnomalyRule,
  CreateAnomalyRuleInput,
  UpdateAnomalyRuleInput,
} from "./schema"


export interface AnomalyRuleRepository {
  find(id: number): Promise<AnomalyRule | null>

  create(input: CreateAnomalyRuleInput): Promise<void>

  update(id: number, input: UpdateAnomalyRuleInput): Promise<void>

  delete(id: number): Promise<void>
}
