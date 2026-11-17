import type {
    AssignmentParameter,
    CreateAssignmentParameterInput,
    UpdateAssignmentParameterInput,
    ImportParameterBindingInput,
    AssignmentParameterWithBase,

} from "./schema"


export interface AssignmentParameterRepository {
    findById(id: number): Promise<AssignmentParameter | null>

    findByAssignmentId(assignmentId: string): Promise<AssignmentParameter[]>

    // listByAssignmentId(assignmentId: string): Promise<AssignmentParameterWithBase[]>


    create(input: CreateAssignmentParameterInput): Promise<void>

    update(id: number, input: UpdateAssignmentParameterInput): Promise<void>

    delete(id: number): Promise<void>


}



