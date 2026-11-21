"use server"

import type { ActionResult, TbmCode } from "@workspace/shared"

import { tbmConnectivityRepository } from "./repository"

import { ENTITY } from "./constants"


export async function remove(tbmCode: TbmCode): Promise<ActionResult> {
  try {
    await tbmConnectivityRepository.delete(tbmCode)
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
