"use client"

import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "@workspace/ui/components/toast"
import { useRouter } from "next/navigation"


import {
  FieldGroup
} from "@workspace/ui/components/field"

import { Button } from "@workspace/ui/components/button"


import {
  type UpdateAssignmentParameterThresholdInput,
  type UpdateAssignmentParameterThresholdOutput,
  type AssignmentParameterThresholdListItem,
  updateAssignmentParameterThresholdSchema
} from "@workspace/tbm-core/parameter"


import { thresholdTypeOptions, severityOptions } from "@workspace/tbm-core/parameter"

import { ENTITY } from "@/lib/tbm/parameter-threshold"

import { update } from "@/lib/tbm/parameter-threshold/action"
import { FormTextField } from "@/components/form/form-text-field"
import { FormSelectField } from "@/components/form/form-select-field"
import { FormNumberField } from "@/components/form/form-number-field"

interface UpdateFormProps {
  row: AssignmentParameterThresholdListItem
  onSuccess?: () => void
  onCancel?: () => void
}

function getDefaultValues(
  row: AssignmentParameterThresholdListItem
): UpdateAssignmentParameterThresholdInput {
  return updateAssignmentParameterThresholdSchema.parse(row)
}

export default function UpdateForm({
  row,
  onSuccess,
  onCancel,
}: UpdateFormProps) {
  const router = useRouter()

  const form = useForm<
    UpdateAssignmentParameterThresholdInput,
    unknown,
    UpdateAssignmentParameterThresholdOutput
  >({
    resolver: zodResolver(updateAssignmentParameterThresholdSchema),
    defaultValues: getDefaultValues(row),
  })

  const { isSubmitting, isDirty } = form.formState

  // 当编辑对象发生变化时，更新表单
  useEffect(() => {
    form.reset(getDefaultValues(row))
  }, [row, form.reset])

  async function onSubmit(data: UpdateAssignmentParameterThresholdOutput) {
    // console.log("提交的数据:", data)

    if (!row.id) {
      toast.add({
        type: "error",
        title: `更新${ENTITY.label}失败`,
        description: `缺少参数ID`,
        priority: "high",
      })
      return
    }
    try {
      const result = await update(row.id, data)

      // console.log("更新字典类型结果:", result)

      if (!result.success) {
        toast.add({
          type: "error",
          title: `更新${ENTITY.label}失败`,
          description: result.message,
          priority: "high",
        })
        return
      }

      toast.add({
        type: "success",
        title: `更新${ENTITY.label}成功`,
        description: `${ENTITY.label}信息已更新`,
      })

      form.reset(data)

      router.refresh()
      onSuccess?.()
    } catch (error) {
      console.error(`更新${ENTITY.label}请求异常:`, error)

      toast.add({
        type: "error",
        title: `更新${ENTITY.label}失败`,
        description: `发生未知错误，请稍后重试`,
        priority: "high",
      })
    }
  }

  function handleReset() {
    form.reset(getDefaultValues(row))
  }

  return (
    <form
      id={`update-assignment-parameter-threshold-${row.id}`}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <input type="hidden" name="code" value={row.id!} />
      <FieldGroup>
        {/* TBM参数名称 */}
        <FormTextField
          control={form.control}
          name="assignment_id"
          label="作业ID"
          readOnly
        />

        <FormNumberField
          control={form.control}
          name="start_ring"
          label="起始环号"
          step={1}
        />

        <FormNumberField
          control={form.control}
          name="end_ring"
          label="结束环号"
          step={1}
        />

        <FormSelectField
          control={form.control}
          name="severity"
          label="告警等级"
          options={severityOptions}
        />

        <FormSelectField
          control={form.control}
          name="threshold_type"
          label="阈值类型"
          options={thresholdTypeOptions}
        />
        <FormNumberField
          control={form.control}
          name="reference_value"
          label="参考值"
          step={0.001}
        />

        <FormNumberField
          control={form.control}
          name="threshold_value"
          label="阀值"
          step={0.001}
        />

        <FormTextField
          control={form.control}
          name="remark"
          label="备注信息"
        />

      </FieldGroup>

      <div className="mt-6 flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={onCancel}
        >
          取消
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={!isDirty || isSubmitting}
          onClick={handleReset}
        >
          重置
        </Button>

        <Button
          type="submit"
          form={`update-assignment-parameter-threshold-${row.id}`}
          disabled={!isDirty || isSubmitting}
        >
          {isSubmitting ? "更新中..." : "保存修改"}
        </Button>
      </div>
    </form>
  )
}
