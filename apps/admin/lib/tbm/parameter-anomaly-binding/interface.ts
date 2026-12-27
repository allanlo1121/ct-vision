import type {
  AnomalyRuleBindingWithRule,
} from "@workspace/tbm-core/parameter"
import { AnomalyRuleBindingRepository } from "@workspace/tbm-core/parameter"

export interface AdminAnomalyRuleBindingRepository extends AnomalyRuleBindingRepository {
  findAll(): Promise<AnomalyRuleBindingWithRule[]>
}
