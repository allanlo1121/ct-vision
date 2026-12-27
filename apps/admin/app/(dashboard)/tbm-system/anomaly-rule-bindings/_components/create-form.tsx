// "use client"

// import * as React from "react"
// import { zodResolver } from "@hookform/resolvers/zod"
// import { useForm } from "react-hook-form"
// import { useRouter } from "next/navigation"
// import { toast } from "@workspace/ui/components/toast"


// import {
//   FieldGroup,
// } from "@workspace/ui/components/field"

// import { Button } from "@workspace/ui/components/button"
// import { FormTextField } from "@/components/form/form-text-field"
// import { FormSelectField } from "@/components/form/form-select-field"
// import { FormNumberField } from "@/components/form/form-number-field"

// import { aggregationOptions, severityOptions } from "@workspace/tbm-core/parameter"
// import { create } from "@/lib/tbm/parameter-control-default/action"
// import { ENTITY } from "@/lib/tbm/parameter-control-default"
// import {
//   type CreateParameterControlDefaultRuleInput,
//   createParameterControlDefaultRuleSchema,
//   createParameterControlDefaultRuleDefaults
// } from "@workspace/tbm-core/parameter"


// interface CreateFormProps {
//   parameterCode: string
//   onSuccess?: () => void
//   onCancel?: () => void
// }

// export default function CreateForm({
//   parameterCode,
//   onSuccess,
//   onCancel,
// }: CreateFormProps) {
//   const router = useRouter()

//   const form = useForm<CreateParameterControlDefaultRuleInput>({
//     resolver: zodResolver(createParameterControlDefaultRuleSchema),
//     defaultValues: {
//       ...createParameterControlDefaultRuleDefaults,
//       parameter_code: parameterCode,

//     },
//   })

//   async function onSubmit(data: CreateParameterControlDefaultRuleInput) {
//     try {
//       const result = await create(data)

//       // console.log("Create application result:", result)

//       if (!result.success) {
//         toast.add({
//           type: "error",
//           description: result.message,
//           priority: "high",
//         })
//         return
//       }

//       toast.add({
//         type: "success",
//         description: `${ENTITY.label}创建成功`,
//       })

//       form.reset()
//       router.refresh()
//       onSuccess?.()
//     } catch (error) {
//       console.error(`创建${ENTITY.label}请求异常:`, error)
//       toast.add({
//         type: "error",
//         description: `创建${ENTITY.label}失败`,
//         priority: "high",
//       })
//     }
//   }
//   function handleCancel() {
//     onCancel?.()
//   }

//   return (
//     <form
//       id="create-parameter-control-default"
//       onSubmit={form.handleSubmit(onSubmit, (errors) => {
//         console.log("表单验证失败:", errors)
//         console.log("当前表单数据:", form.getValues())
//       })}
//     >
//       <FieldGroup>
//         {/* TBM参数名称 */}
//         <FormTextField
//           control={form.control}
//           name="parameter_code"
//           label="TBM参数名称"
//           readOnly
//         />

//         <FormSelectField
//           control={form.control}
//           name="severity"
//           label="告警等级"
//           options={severityOptions}
//         />

//         <FormSelectField
//           control={form.control}
//           name="aggregation"
//           label="统计类型"
//           options={aggregationOptions}
//         />
//         <FormNumberField
//           control={form.control}
//           name="target_value"
//           label="目标值"
//           step={0.001}
//         />

//         <FormNumberField
//           control={form.control}
//           name="min_value"
//           label="最小值"
//           step={0.001}
//         />

//         <FormNumberField
//           control={form.control}
//           name="max_value"
//           label="最大值"
//           step={0.001}
//         />

//         <FormTextField
//           control={form.control}
//           name="description"
//           label="描述信息"
//         />
//       </FieldGroup>

//       <div className="mt-6 flex justify-end gap-2">
//         <Button type="button" onClick={handleCancel}>
//           取消
//         </Button>
//         <Button type="button" variant="outline" onClick={() => form.reset()}>
//           重置
//         </Button>

//         <Button
//           type="submit"
//           form="create-parameter-control-default"
//           disabled={form.formState.isSubmitting}
//         >
//           {form.formState.isSubmitting ? "创建中..." : `创建${ENTITY.label}`}
//         </Button>
//       </div>
//     </form>
//   )
// }
