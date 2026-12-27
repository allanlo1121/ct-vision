// "use client"

// import { useEffect } from "react"
// import { zodResolver } from "@hookform/resolvers/zod"
// import { Control, Controller, useForm } from "react-hook-form"
// import { toast } from "@workspace/ui/components/toast"
// import { useRouter } from "next/navigation"

// import {
//   FieldGroup,

// } from "@workspace/ui/components/field"

// import { Button } from "@workspace/ui/components/button"
// import { FormTextField } from "@/components/form/form-text-field"
// import { FormSelectField } from "@/components/form/form-select-field"
// import { FormNumberField } from "@/components/form/form-number-field"

// import { aggregationOptions, ControlRuleWithParameter, severityOptions } from "@workspace/tbm-core/parameter"

// import {
//   updateParameterControlDefaultRuleSchema,

//   type ParameterControlDefaultRuleListItem,
//   type UpdateParameterControlDefaultRuleInput,
//   type UpdateParameterControlDefaultRuleOutput
// } from "@workspace/tbm-core/parameter"


// import { ENTITY } from "@/lib/tbm/parameter-control-default"
// import { update } from "@/lib/tbm/parameter-control-default/action"

// interface UpdateFormProps {
//   row: ControlRuleWithParameter
//   onSuccess?: () => void
//   onCancel?: () => void
// }

// function getDefaultValues(
//   row: ControlRuleWithParameter
// ): UpdateParameterControlDefaultRuleInput {
//   return updateParameterControlDefaultRuleSchema.parse({
//     ...row,
//     parameter_code: row.parameter.code,
//   })
// }

// export default function UpdateForm({
//   row,
//   onSuccess,
//   onCancel,
// }: UpdateFormProps) {
//   const router = useRouter()

//   const form = useForm<
//     UpdateParameterControlDefaultRuleInput,
//     unknown,
//     UpdateParameterControlDefaultRuleOutput
//   >({
//     resolver: zodResolver(updateParameterControlDefaultRuleSchema),
//     defaultValues: getDefaultValues(row),
//   })

//   const { isSubmitting, isDirty } = form.formState

//   // 当编辑对象发生变化时，更新表单
//   useEffect(() => {
//     form.reset(getDefaultValues(row))
//   }, [row, form.reset])

//   async function onSubmit(data: UpdateParameterControlDefaultRuleOutput) {
//     // console.log("提交的数据:", data)
//     try {
//       const result = await update(row.id!, data)

//       // console.log("更新字典类型结果:", result)

//       if (!result.success) {
//         toast.add({
//           type: "error",
//           title: `更新${ENTITY.label}失败`,
//           description: result.message,
//           priority: "high",
//         })
//         return
//       }

//       toast.add({
//         type: "success",
//         title: `更新${ENTITY.label}成功`,
//         description: `${ENTITY.label}信息已更新`,
//       })

//       form.reset(data)

//       router.refresh()
//       onSuccess?.()
//     } catch (error) {
//       console.error(`更新${ENTITY.label}请求异常:`, error)

//       toast.add({
//         type: "error",
//         title: `更新${ENTITY.label}失败`,
//         description: `发生未知错误，请稍后重试`,
//         priority: "high",
//       })
//     }
//   }

//   function handleReset() {
//     form.reset(getDefaultValues(row))
//   }

//   return (
//     <form
//       id={`update-parameter-control-default-rule-${row.id}`}
//       onSubmit={form.handleSubmit(onSubmit)}
//     >
//       <input type="hidden" name="code" value={row.id!} />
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
//         <Button
//           type="button"
//           variant="outline"
//           disabled={isSubmitting}
//           onClick={onCancel}
//         >
//           取消
//         </Button>

//         <Button
//           type="button"
//           variant="outline"
//           disabled={!isDirty || isSubmitting}
//           onClick={handleReset}
//         >
//           重置
//         </Button>

//         <Button
//           type="submit"
//           form={`update-parameter-control-default-rule-${row.id}`}
//           disabled={!isDirty || isSubmitting}
//         >
//           {isSubmitting ? "更新中..." : "保存修改"}
//         </Button>
//       </div>
//     </form>
//   )
// }
