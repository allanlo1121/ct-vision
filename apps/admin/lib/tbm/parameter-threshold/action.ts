"use server"

import type { ActionResult } from "@workspace/shared"
import type {
    CreateParameterThresholdInput,
    UpdateParameterThresholdInput,
} from "@workspace/tbm/parameter"
import { parameterThresholdRepository } from "./repository"
import { ENTITY } from "./constants"

export async function create(
    input: CreateParameterThresholdInput
): Promise<ActionResult> {
    try {
        await parameterThresholdRepository.create(input)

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
    input: UpdateParameterThresholdInput
): Promise<ActionResult> {
    try {
        await parameterThresholdRepository.update(id, input)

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

export async function upsertMany(
    inputs: CreateParameterThresholdInput[]
): Promise<ActionResult> {
    try {
        await parameterThresholdRepository.upsertMany(inputs)

        return {
            success: true,
            data: undefined,
        }
    } catch (error) {
        return {
            success: false,
            message: (error as Error).message,
            code: `UPSERT_${ENTITY.code}_FAILED`,
        }
    }
}

// export async function setDisabled(
//     id: number,
//     input: { is_disabled: boolean }
// ): Promise<ActionResult> {
//     try {
//         await parameterThresholdRepository.update(id, input)

//         return {
//             success: true,
//             data: undefined,
//         }
//     } catch (error) {
//         return {
//             success: false,
//             message: (error as Error).message,
//             code: `SETDISABLED_${ENTITY.code}_FAILED`,
//         }
//     }
// }

export async function remove(
    id: number
): Promise<ActionResult> {
    try {
        await parameterThresholdRepository.delete(id)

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
