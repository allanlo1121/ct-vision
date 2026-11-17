"use server"

import type { ActionResult } from "@workspace/shared"
import { ENTITY } from "./constants"
import type {
  CreateTunnelInput,
  UpdateTunnelInput,
} from "@workspace/proj/tunnel"
import { tunnelRepository } from "./repository"

export async function create(
  input: CreateTunnelInput
): Promise<ActionResult> {
  try {
    await tunnelRepository.create(input)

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
  id: string,
  input: UpdateTunnelInput
): Promise<ActionResult> {
  try {
    await tunnelRepository.update(id, input)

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

export async function setDisabled(
  id: string,
  input: { is_disabled: boolean }
): Promise<ActionResult> {
  try {
    await tunnelRepository.update(id, input)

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

export async function remove(id: string): Promise<ActionResult> {
  try {
    await tunnelRepository.delete(id)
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

import {
  getTunnelPickerById,
  listTunnelPicker,
} from "./repository"

import type { TunnelPickerQuery } from "./types"

export async function fetchTunnelPicker(
  query: TunnelPickerQuery
) {
  return listTunnelPicker(query)
}

export async function fetchTunnelPickerById(id: string) {
  return getTunnelPickerById(id)
}
