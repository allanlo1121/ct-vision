import type {
    AssignmentParameterControlRule,
    CreateAssignmentParameterControlRuleInput,
    UpdateAssignmentParameterControlRuleInput,
    AssignmentParameterControlRuleListItem
} from "./rule.schema"


export interface ParameterControlRuleRepository {
    findById(id: number): Promise<AssignmentParameterControlRule | null>

    findByAssignmentId(assignmentId: string): Promise<AssignmentParameterControlRule[]>

    listBySubsystem(
        assignmentId: string,
        subsystemCode: string | null
    ): Promise<AssignmentParameterControlRuleListItem[]>

    findByTbmCodes(tbmCodes: string[]): Promise<AssignmentParameterControlRuleListItem[]>

    create(input: CreateAssignmentParameterControlRuleInput): Promise<void>

    update(id: number, input: UpdateAssignmentParameterControlRuleInput): Promise<void>

    delete(id: number): Promise<void>

    import(
        assignmentId: string,
        rows: any[]
    ): Promise<number>
}