"use client"

import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "@workspace/ui/components/toast"
import { useRouter } from "next/navigation"


import {
  FieldGroup,
} from "@workspace/ui/components/field"


import { Button } from "@workspace/ui/components/button"

import {
  updateTunnelSchema,
  type Tunnel,
  type UpdateTunnelInput,
  type UpdateTunnelOutput
} from "@workspace/proj/tunnel"

import { update } from "@/lib/proj/tunnel/action"
import { ENTITY } from "@/lib/proj/tunnel"
import { FormNumberField } from "@/components/form/form-number-field"
import { FormSwitchField } from "@/components/form/form-switch-field"
import { FormTextField } from "@/components/form/form-text-field"
import { FormTextareaField } from "@/components/form/form-textarea-field"


interface UpdateFormProps {
  row: Tunnel
  onSuccess?: () => void
  onCancel?: () => void
}

function getDefaultValues(row: Tunnel): UpdateTunnelInput {
  return updateTunnelSchema.parse(row)
}

export default function UpdateForm({
  row,
  onSuccess,
  onCancel,
}: UpdateFormProps) {
  const router = useRouter()

  const form = useForm<
    UpdateTunnelInput,
    unknown,
    UpdateTunnelOutput
  >({
    resolver: zodResolver(updateTunnelSchema),
    defaultValues: getDefaultValues(row),
  })

  const { isSubmitting, isDirty } = form.formState

  // 当编辑对象发生变化时，更新表单
  useEffect(() => {
    form.reset(getDefaultValues(row))
  }, [row, form.reset])

  async function onSubmit(data: UpdateTunnelOutput) {
    // console.log("提交的数据:", data)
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
      id={`update-tunnel-${row.id}`}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <FormTextField
          control={form.control}
          name="engineering_unit_id"
          label="所属工程单元"
          readOnly
        />

        <FormTextField
          control={form.control}
          name="name"
          label="隧道简称"
          placeholder="输入隧道简称"
        />

        <FormTextField
          control={form.control}
          name="full_name"
          label="隧道全称"
          placeholder="输入隧道全称"
        />

        <FormTextareaField
          control={form.control}
          name="overview"
          label="隧道概述"
          placeholder="输入描述（选填）"
          maxLength={500}
        />
        <FormTextField
          control={form.control}
          name="chainage_prefix"
          label="桩号前缀"
          placeholder="输入桩号前缀"
        />
        <FormNumberField
          control={form.control}
          name="start_chainage"
          label="起始桩号"
          placeholder="0"
          min={0}
          step={0.001}
        />
        <FormNumberField
          control={form.control}
          name="end_chainage"
          label="终止桩号"
          placeholder="0"
          min={0}
          step={0.001}
        />
        <FormNumberField
          control={form.control}
          name="chainage_adjustment"
          label="长短链"
          placeholder="0"
          step={0.001}
        />
        <FormNumberField
          control={form.control}
          name="start_ring"
          label="起始环号"
          placeholder="0"
          min={0}
          step={1}
        />
        <FormNumberField
          control={form.control}
          name="end_ring"
          label="终止环号"
          placeholder="0"
          min={0}
          step={1}
        />
        <FormNumberField
          control={form.control}
          name="excavation_diameter"
          label="开挖直径"
          placeholder="请输入开挖直径"
          min={0}
          step={1}
        />
        {/* 是否禁用 */}
        <FormSwitchField
          control={form.control}
          name="is_disabled"
          label="是否禁用"
          description="禁用后，该隧道将不再参与正常业务选择"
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
          form={`update-tunnel-${row.id}`}
          disabled={!isDirty || isSubmitting}
        >
          {isSubmitting ? "更新中..." : "保存修改"}
        </Button>
      </div>
    </form>
  )
}
