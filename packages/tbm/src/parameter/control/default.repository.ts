


import type {
    ParameterControlDefaultRule,
    ParameterControlDefaultRuleListItem,
    CreateParameterControlDefaultRuleInput,
    UpdateParameterControlDefaultRuleInput,
    ImportParameterControlDefaultRuleInput,
} from "./default.schema"


export interface ParameterControlDefaultRuleRepository {
    findById(id: number): Promise<ParameterControlDefaultRule | null>

    findByParameterCode(parameterCode: string): Promise<ParameterControlDefaultRule | null>

    findAll(subsystemCode: string | null): Promise<ParameterControlDefaultRule[]>

    listBySubsystem(subsystemCode: string | null): Promise<ParameterControlDefaultRuleListItem[]>

    create(input: CreateParameterControlDefaultRuleInput): Promise<void>

    update(id: number, input: UpdateParameterControlDefaultRuleInput): Promise<void>

    delete(id: number): Promise<void>

    insertMany(input: ImportParameterControlDefaultRuleInput): Promise<void>
}
