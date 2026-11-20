import type {
  TbmAssignment,
  CreateTbmAssignmentInput,
  UpdateTbmAssignmentInput
} from "./schema"


export interface TbmAssignmentRepository {
  find(id: string): Promise<TbmAssignment | null>

  create(input: CreateTbmAssignmentInput): Promise<void>

  update(
    id: string,
    input: UpdateTbmAssignmentInput
  ): Promise<void>

  delete(id: string): Promise<void>
}
