"use client"

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@workspace/ui/components/drawer"
import { ENTITY } from "@/lib/equip/tbm"

import UpdateForm from "./update-form"

import type { Tbm } from "@workspace/tbm-core/tbm"
import type { CodeNameOption } from "@workspace/shared"

interface UpdateDrawerProps {
  tbm: Tbm
  tbmTypeOptions: CodeNameOption[]
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UpdateDrawer({
  tbm,
  tbmTypeOptions,
  open,
  onOpenChange,
}: UpdateDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-3xl">
          <DrawerHeader>
            <DrawerTitle>更新{ENTITY.label}</DrawerTitle>
            <DrawerDescription>修改{ENTITY.label}的基本信息及状态。</DrawerDescription>
          </DrawerHeader>

          <div className="px-4 pb-6">
            <UpdateForm
              key={tbm.code}
              tbm={tbm}
              tbmTypeOptions={tbmTypeOptions}
              onSuccess={() => onOpenChange(false)}
              onCancel={() => onOpenChange(false)}
            />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
