"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "@workspace/ui/components/toast"
import { useRouter } from "next/navigation"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldContent,
  FieldDescription,
} from "@workspace/ui/components/field"

import { Button } from "@workspace/ui/components/button"

import { TunnelPicker } from "./tunnel-picker"

import { create } from "@/lib/equip/tbm-assignment/action"
import { ENTITY } from "@/lib/equip/tbm-assignment"
import {
  type CreateTbmAssignmentInput,
  createTbmAssignmentSchema,
  createTbmAssignmentDefaults
} from "@workspace/tbm-core/assignment"

import { advanceDirectionOptions } from "@workspace/tbm-core/assignment"
import { FormTextField } from "@/components/form/form-text-field"
import { FormDateTimeField } from "@/components/form/form-datetime-field"
import { FormTextareaField } from "@/components/form/form-textarea-field"
import { FormSelectField } from "@/components/form/form-select-field"

interface CreateFormProps {
  tbmCode: string
  onSuccess?: () => void
  onCancel?: () => void
}

export default function CreateForm({
  tbmCode,
  onSuccess,
  onCancel,
}: CreateFormProps) {
  const router = useRouter()

  const form = useForm<CreateTbmAssignmentInput>({
    resolver: zodResolver(createTbmAssignmentSchema),
    defaultValues: {
      ...createTbmAssignmentDefaults,
      tbm_code: tbmCode,
    },
  })

  async function onSubmit(data: CreateTbmAssignmentInput) {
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
      id={`create-tbm-assignment-${tbmCode}`}
      onSubmit={form.handleSubmit(onSubmit, (errors) => {
        console.log("表单验证失败:", errors)
        console.log("当前表单数据:", form.getValues())
      })}
    >
      <FieldGroup>
        {/* TBM编码 */}
        <FormTextField
          control={form.control}
          name="tbm_code"
          label="TBM编码"
          readOnly
          placeholder="输入TBM编码"
        />
        <Controller
          name="tunnel_id"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={`create-tbm-assignment-${tbmCode}-tunnel_id`}
              >
                所属隧道
              </FieldLabel>

              <TunnelPicker
                selectedId={field.value ?? null}
                onChange={field.onChange}
                disabled={field.disabled}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <FormSelectField
          control={form.control}
          name="advance_direction"
          label="掘进方向"
          options={advanceDirectionOptions}
          placeholder="请选择掘进方向"
          id={`create-tbm-assignment-${tbmCode}-advance_direction`}
        />

        <FormDateTimeField
          control={form.control}
          name="start_date"
          label="开始日期"
          id={`create-tbm-assignment-${tbmCode}-start_date`}
        />

        <FormDateTimeField
          control={form.control}
          name="end_date"
          label="结束日期"
          id={`create-tbm-assignment-${tbmCode}-end_date`}
        />

        <FormTextareaField
          control={form.control}
          name="remark"
          label="备注信息"
          placeholder="输入描述（选填）"
          maxLength={500}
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
          form={`create-tbm-assignment-${tbmCode}`}
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "创建中..." : `创建${ENTITY.label}`}
        </Button>
      </div>
    </form>
  )
}
