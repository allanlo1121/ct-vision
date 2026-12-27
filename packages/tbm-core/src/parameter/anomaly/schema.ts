// import { z } from "zod"
// import { anomalyStatusSchema } from "./enum"

// import {
//   serialIdSchema,
//   remarkSchema,
//   positiveIntSchema,
//   timestampSchema,
//   reviewStatusSchema,
//   uuidSchema,
//   ringNoSchema,
//   chainageSchema,
//   jsonObjectSchema,  
//   auditSchema,
//   intervalMsSchema,

//   sortOrderSchema,
// } from "@workspace/shared/schemas"


// import { anomalyRuleTypeSchema } from "./enum"
// import { parameterCodeSchema } from "../enum"
// import { tbmCodeSchema } from "../../enum"

// export const parameterBaselineSchema = z.object({
//   median: z.number().describe("历史中位数"),
//   mad: z.number().nonnegative().describe("中位数绝对偏差"),

//   min: z.number().describe("历史最小值"),
//   max: z.number().describe("历史最大值"),

//   lastValue: z.number().describe("最后一个有效采样值"),

//   sampleCount: z.number().int().positive().describe("有效样本数量"),
// })

// export type ParameterBaseline = z.infer<typeof parameterBaselineSchema>

// /**
//  * 参数可疑检测基础字段规则
//  */
// export const parameterAnomalyBaseSchema = z.object({
//   tbm_code: tbmCodeSchema,
//   assignment_id: uuidSchema,
//   parameter_code: parameterCodeSchema,
//   ring_no: ringNoSchema,
//   chainage: chainageSchema.nullable(),
//   started_at: timestampSchema,
//   sampled_at: timestampSchema,
//   status: anomalyStatusSchema,
//   current_value: z.number(),

//   reference_value: z.number(),
//   deviation: z.number(),
//   step_delta: z.number(),
 

//   baseline_snapshot: parameterBaselineSchema,
//   is_accepted: z.boolean()
// })

// export const parameterAnomalySchema = parameterAnomalyBaseSchema.safeExtend({
//   id: serialIdSchema,
// })

// export const parameterAnomalyWithAuditSchema =
//   parameterAnomalySchema.safeExtend({
//     created_at: timestampSchema,
//   })

// export const createParameterAnomalySchema = parameterAnomalyBaseSchema

// export const updateParameterAnomalySchema = parameterAnomalySchema
//   .omit({
//     id: true,
//   })
//   .partial()

// export type ParameterAnomaly = z.infer<typeof parameterAnomalySchema>

// export type ParameterAnomalyBase = z.infer<typeof parameterAnomalyBaseSchema>

// export type CreateParameterAnomalyInput = z.input<
//   typeof createParameterAnomalySchema
// >

// export type CreateParameterAnomalyOutput = z.output<
//   typeof createParameterAnomalySchema
// >

// export type UpdateParameterAnomalyInput = z.input<
//   typeof updateParameterAnomalySchema
// >
// export type UpdateParameterAnomalyOutput = z.output<
//   typeof updateParameterAnomalySchema
// >

// export type ParameterAnomalyFields = keyof z.infer<
//   typeof parameterAnomalySchema
// >





// /**
//  * 参数阀值基础字段规则
//  */
// export const anomalyRuleBaseSchema = z.object({
//   name: z.string(),

//   rule_type: anomalyRuleTypeSchema,

//   window_ms: intervalMsSchema,

//   min_samples: positiveIntSchema,

//   config: z.record(z.string(), z.json()).default({}),

//   remark: remarkSchema,
// })

// export const anomalyRuleSchema = anomalyRuleBaseSchema.safeExtend({
//   id: serialIdSchema,
//   is_enabled: z.boolean(),
// })

// export const anomalyRuleWithAuditSchema = anomalyRuleSchema.safeExtend({
//   ...auditSchema.shape,
// })

// export const createAnomalyRuleSchema = anomalyRuleBaseSchema

// export const updateAnomalyRuleSchema = anomalyRuleSchema
//   .omit({
//     id: true,
//   })
//   .partial()

// export type AnomalyRule = z.infer<typeof anomalyRuleSchema>

// export type AnomalyRuleBase = z.infer<typeof anomalyRuleBaseSchema>

// export type CreateAnomalyRuleInput = z.input<typeof createAnomalyRuleSchema>

// export type CreateAnomalyRuleOutput = z.output<typeof createAnomalyRuleSchema>

// export type UpdateAnomalyRuleInput = z.input<typeof updateAnomalyRuleSchema>
// export type UpdateAnomalyRuleOutput = z.output<typeof updateAnomalyRuleSchema>

// export type anomalyRuleFields = keyof z.infer<typeof anomalyRuleSchema>

// export const createAnomalyRuleDefaults = {
//   name: "参数校验规则",
//   rule_type: "mean_deviation",
//   window_ms: 10000,
//   min_samples: 24,
//   config: {},
//   remark: null,
// } satisfies CreateAnomalyRuleInput

// export const meanDeviationConfigSchema = z.object({
//   threshold: z.number().positive(),
//   use_absolute: z.boolean().default(true),
// })

// export type MeanDeviationConfig = z.infer<typeof meanDeviationConfigSchema>

// export const anomalyRuleBindingBaseSchema = z.object({
//   anomaly_rule_id: serialIdSchema,
//   parameter_code: parameterCodeSchema,
 
//   sort_order: sortOrderSchema,
// })



// export type AnomalyRuleBindingBase = z.infer<typeof anomalyRuleBindingBaseSchema>

// export const anomalyRuleBindingSchema = anomalyRuleBindingBaseSchema.safeExtend({
//   id: serialIdSchema,
//   is_enabled: z.boolean(),
// })

// export const createAnomalyRuleBindingSchema = anomalyRuleBindingBaseSchema

// export const updateAnomalyRuleBindingSchema = anomalyRuleBindingSchema
//   .omit({
//     id: true,
//   })
//   .partial()



// export type AnomalyRuleBinding = z.infer<typeof anomalyRuleBindingSchema>

// export type CreateAnomalyRuleBindingInput = z.input<typeof createAnomalyRuleBindingSchema>

// export type UpdateAnomalyRuleBindingInput = z.input<typeof updateAnomalyRuleBindingSchema>
// export type UpdateAnomalyRuleBindingOutput = z.output<typeof updateAnomalyRuleBindingSchema>
// export type CreateAnomalyRuleBindingOutput = z.output<typeof createAnomalyRuleBindingSchema>


// export const anomalyRuleBindingWithRuleSchema = anomalyRuleBindingSchema.extend({
//   rule: anomalyRuleSchema,
// })

// export type AnomalyRuleBindingWithRule = z.infer<
//   typeof anomalyRuleBindingWithRuleSchema
// >