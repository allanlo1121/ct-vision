import type {
  ProcessingError,
  CreateProcessingErrorInput,
} from "./schema"

export interface ProcessingErrorRepository {

  findById(id: string): Promise<ProcessingError | null>

  findByTbmCode(tbmCode: string): Promise<ProcessingError[]>

  findByAssignmentId(assignmentId: string): Promise<ProcessingError[]>

  findAll(): Promise<ProcessingError[]>

  create(input: CreateProcessingErrorInput): Promise<ProcessingError | null>
}
