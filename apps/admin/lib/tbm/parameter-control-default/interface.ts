import type {
  SubsystemCode,
  ParameterControlDefaultRuleRepository,
  ParameterControlDefaultRule,
  CreateParameterControlDefaultRuleInput,
  UpdateParameterControlDefaultRuleInput,
  ControlRuleWithParameter,
} from "@workspace/tbm-core/parameter"

import {
  parameterControlDefaultRuleSchema,
  type ImportParameterControlDefaultRuleInput,
  type ParameterControlDefaultRuleListItem,
  parameterControlDefaultRuleListItemSchema,
} from "@workspace/tbm-core/parameter"

export interface AdminParameterControlDefaultRuleRepository extends ParameterControlDefaultRuleRepository {
  listBySubsystem(
    subsystemCode: SubsystemCode | null
  ): Promise<ControlRuleWithParameter[]>
}
