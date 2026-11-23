
import { z } from "zod";
import type { ParameterCode } from "@workspace/tbm-core/parameter"
import { nameSchema } from "@workspace/shared";
import { parameterControlDefaultRuleBaseSchema } from "@workspace/tbm-core/parameter";

export const parameterRuleSchemma = parameterControlDefaultRuleBaseSchema.safeExtend({
    parameter_name: nameSchema.describe("参数名称"),
    parameter_unit: z.string().nullable().describe("参数单位")
}).describe("参数规则")




