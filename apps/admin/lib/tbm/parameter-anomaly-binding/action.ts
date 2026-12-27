"use server"

import type { ActionResult } from "@workspace/shared"
import type {
  CreateAnomalyRuleInput,
  UpdateAnomalyRuleInput,
} from "@workspace/tbm-core/parameter"
import { anomalyRuleRepository } from "./repository"
import { ENTITY } from "./constants"

export async function create(
  input: CreateAnomalyRuleInput
): Promise<ActionResult> {
  try {
    await anomalyRuleRepository.create(input)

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
  input: UpdateAnomalyRuleInput
): Promise<ActionResult> {
  try {
    await anomalyRuleRepository.update(id, input)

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

export async function remove(id: number): Promise<ActionResult> {
  try {
    await anomalyRuleRepository.delete(id)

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
