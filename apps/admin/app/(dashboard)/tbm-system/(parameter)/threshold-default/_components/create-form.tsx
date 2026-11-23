"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "@workspace/ui/components/toast"
import { useRouter } from "next/navigation"

import {
  FieldGroup,
} from "@workspace/ui/components/field"


import { Button } from "@workspace/ui/components/button"
import { FormTextField } from "@/components/form/form-text-field"
import { FormSelectField } from "@/components/form/form-select-field"
import { FormNumberField } from "@/components/form/form-number-field"

import { create } from "@/lib/tbm/parameter-threshold/action"
import { ENTITY } from "@/lib/tbm/parameter-threshold"
import {
  type CreateParameterThresholdInput,
  createParameterThresholdSchema,
  createParameterThresholdDefaults,
} from "@workspace/tbm-core/parameter"

import { thresholdTypeOptions, severityOptions } from "@workspace/tbm-core/parameter"


interface CreateFormProps {
  parameter_code: string
  onSuccess?: () => void
  onCancel?: () => void
}

export default function CreateForm({
  parameter_code,
  onSuccess,
  onCancel,
}: CreateFormProps) {
  const router = useRouter()

  const form = useForm<CreateParameterThresholdInput>({
    resolver: zodResolver(createParameterThresholdSchema),
    defaultValues: {
      ...createParameterThresholdDefaults,
      parameter_code: parameter_code,
    },
  })

  async function onSubmit(data: CreateParameterThresholdInput) {
    try {
      const result = await create(data)

      // console.log("Create application result:", result)

      if (!result.success) {
        toast.add({
          type: "error",
          description: result.message,
          priority: "high",
        })
        return
      }

      toast.add({
        type: "success",
        description: `${ENTITY.label}创建成功`,
      })

      form.reset()
      router.refresh()
      onSuccess?.()
    } catch (error) {
      console.error(`创建${ENTITY.label}请求异常:`, error)
      toast.add({
        type: "error",
        description: `创建${ENTITY.label}失败`,
        priority: "high",
      })
    }
  }
  function handleCancel() {
    onCancel?.()
  }

  return (
    <form
      id="create-parameter-threshold"
      onSubmit={form.handleSubmit(onSubmit, (errors) => {
        console.log("表单验证失败:", errors)
        console.log("当前表单数据:", form.getValues())
      })}
    >
      <FieldGroup>
        {/* TBM参数名称 */}
        <FormTextField
          control={form.control}
          name="parameter_code"
          label="TBM参数名称"
          readOnly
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
        <Button type="button" onClick={handleCancel}>
          取消
        </Button>
        <Button type="button" variant="outline" onClick={() => form.reset()}>
          重置
        </Button>

        <Button
          type="submit"
          form="create-parameter-threshold"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "创建中..." : `创建${ENTITY.label}`}
        </Button>
      </div>
    </form>
  )
}
