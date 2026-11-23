"use server"

import type { ActionResult } from "@workspace/shared"
import type {
  CreateAssignmentParameterThresholdInput,
  UpdateAssignmentParameterThresholdInput,
  ImportAssignmentParameterThresholdInput,
} from "@workspace/tbm-core/parameter"
import { assignmentParameterThresholdRepository } from "./repository"
import { ENTITY } from "./constants"

export async function create(
  input: CreateAssignmentParameterThresholdInput
): Promise<ActionResult> {
  try {
    await assignmentParameterThresholdRepository.create(input)

    return {
      success: true,
      data: undefined,
    }
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message,
      code: `CREATE_${ENTITY.code}_FAILED`,
    }
  }
}

export async function update(
  id: number,
  input: UpdateAssignmentParameterThresholdInput
): Promise<ActionResult> {
  try {
    await assignmentParameterThresholdRepository.update(id, input)

    return {
      success: true,
      data: undefined,
    }
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message,
      code: `UPDATE_${ENTITY.code}_FAILED`,
    }
  }
}


export async function remove(
  id: number
): Promise<ActionResult> {
  try {
    await assignmentParameterThresholdRepository.delete(id)

    return {
      success: true,
      data: undefined,
    }
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message,
      code: `DELETE_${ENTITY.code}_FAILED`,
    }
  }
}


export async function imports(
  assignmentId: string,
  rows: ImportAssignmentParameterThresholdInput[]
): Promise<ActionResult<number>> {
  try {
    const importedCount = await assignmentParameterThresholdRepository.import(assignmentId, rows)

    return {
      success: true,
      data: importedCount,
    }
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message,
      code: `IMPORT_${ENTITY.code}_FAILED`,
    }
  }
}