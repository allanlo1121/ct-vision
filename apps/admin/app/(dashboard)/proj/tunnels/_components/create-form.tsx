"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "@workspace/ui/components/toast"
import { useRouter } from "next/navigation"
import * as z from "zod"

import {
  FieldGroup,
} from "@workspace/ui/components/field"

import { FormNumberField } from "@/components/form/form-number-field"
import { FormTextField } from "@/components/form/form-text-field"
import { FormTextareaField } from "@/components/form/form-textarea-field"

import { createTunnelSchema, createTunnelDefaults } from "@workspace/proj/tunnel"

import { Button } from "@workspace/ui/components/button"

import { ENTITY } from "@/lib/proj/tunnel"

import { create } from "@/lib/proj/tunnel/action"

interface CreateFormProps {
  unitId: string
  onSuccess?: () => void
  onCancel?: () => void
}

export default function CreateForm({
  unitId,
  onSuccess,
  onCancel,
}: CreateFormProps) {
  const router = useRouter()
  const form = useForm<z.infer<typeof createTunnelSchema>>({
    resolver: zodResolver(createTunnelSchema),
    defaultValues: {
      ...createTunnelDefaults,
      engineering_unit_id: unitId
    },
  })

  async function onSubmit(data: z.infer<typeof createTunnelSchema>) {
    console.log("Create section data:", data)
    try {
      const result = await create(data)

      // console.log("Create application result:", result)

      if (!result.success) {
        toast.add({
          type: "error",
          title: `创建${ENTITY.label}失败`,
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
      id={`create-${ENTITY.key}`}
      onSubmit={form.handleSubmit(onSubmit, (errors) => {
        console.log("表单验证失败:", errors)
        console.log("当前表单数据:", form.getValues())
      })}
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
      </FieldGroup>

      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={handleCancel}>
          取消
        </Button>
        <Button type="button" variant="outline" onClick={() => form.reset()}>
          重置
        </Button>

        <Button
          type="submit"
          form={`create-${ENTITY.key}`}
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "创建中..." : `创建${ENTITY.label}`}
        </Button>
      </div>
    </form>
  )
}
