import type {
  ApplyRingPhaseResult,
  RingPhaseRecord,
  ApplyRingPhaseInput,
} from "./schema"

export interface RingPhaseRecordRepository {
  findByTbmCode(tbmCode: string): Promise<RingPhaseRecord[]>

  findByAssignmentId(assignmentId: string): Promise<RingPhaseRecord[]>

  findAll(): Promise<RingPhaseRecord[]>

  apply(input: ApplyRingPhaseInput): Promise<ApplyRingPhaseResult>
}
