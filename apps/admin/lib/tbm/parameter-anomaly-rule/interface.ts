import type {
  AnomalyRuleRepository,
  AnomalyRule,
} from "@workspace/tbm-core/parameter"

export interface AdminAnomalyRuleRepository extends AnomalyRuleRepository {
  findAll(): Promise<AnomalyRule[]>
}
