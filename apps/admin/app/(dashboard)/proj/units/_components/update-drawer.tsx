"use client"

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@workspace/ui/components/drawer"
import { TITLE } from "../constants"

import UpdateForm from "./update-form"
import type { EngineeringUnit } from "@workspace/proj/unit"

import { ENTITY, type EngineeringUnitOptions } from "@/lib/proj/unit"

interface UpdateDrawerProps {
  unit: EngineeringUnit
  options: EngineeringUnitOptions
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UpdateDrawer({
  unit,
  options,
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
              key={unit.id}
              unit={unit}
              options={options}
              onSuccess={() => onOpenChange(false)}
              onCancel={() => onOpenChange(false)}
            />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
