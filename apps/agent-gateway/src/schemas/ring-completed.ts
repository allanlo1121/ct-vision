
import z from "zod";
import { ringNoSchema, tbmCodeSchema, uuidSchema } from "@workspace/shared";

import { ringPhaseStatsSchema, ringParameterStatsSchema } from "./realdata";

import { tbmAssignmentAgentSchema } from "./assignment";


export const ringCompletedSchema = z.object({
    tbmCode: tbmCodeSchema,
    assignmentId: uuidSchema.describe("盾构机作业ID"),
    ringNo: ringNoSchema.describe("环号"),
})

export type RingCompletedInput = z.infer<typeof ringCompletedSchema>

export const ringCompletedResultSchema = z.object({
    assignment: tbmAssignmentAgentSchema.describe("TBM、项目、工点、隧道信息"),
    ring: ringPhaseStatsSchema.describe("环信息"),
    parameters: z.array(ringParameterStatsSchema).describe("参数统计及 Control"),
})

export type RingCompletedResult = z.infer<typeof ringCompletedResultSchema>

