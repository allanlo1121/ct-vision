"use server"

import type { ActionResult } from "@workspace/shared"
import type {
  CreateParameterControlDefaultRuleInput,
  ImportParameterControlDefaultRuleInput,
  UpdateParameterControlDefaultRuleInput,
} from "@workspace/tbm-core/parameter"
import { parameterControlDefaultRuleRepository } from "./repository"
import { ENTITY } from "./constants"

export async function create(
  input: CreateParameterControlDefaultRuleInput
): Promise<ActionResult> {
  try {
    await parameterControlDefaultRuleRepository.create(input)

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
  input: UpdateParameterControlDefaultRuleInput
): Promise<ActionResult> {
  try {
    await parameterControlDefaultRuleRepository.update(id, input)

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

export async function insertMany(
  input: ImportParameterControlDefaultRuleInput
): Promise<ActionResult> {
  try {
    await parameterControlDefaultRuleRepository.insertMany(input)

    return {
      success: true,
      data: undefined,
    }
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message,
      code: `INSERT_${ENTITY.code}_FAILED`,
    }
  }
}

export async function setEnabled(
  id: number,
  input: { is_enabled: boolean }
): Promise<ActionResult> {
  try {
    await parameterControlDefaultRuleRepository.update(id, input)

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
    await parameterControlDefaultRuleRepository.delete(id)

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