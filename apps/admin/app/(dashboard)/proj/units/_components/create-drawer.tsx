"use client"

import { Plus } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@workspace/ui/components/drawer"

import CreateForm from "./create-form"
import { ENTITY, type EngineeringUnitOptions } from "@/lib/proj/unit"
import { useState } from "react"

interface CreateDrawerProps {
  projectId: string | null
  options: EngineeringUnitOptions

}

export function CreateDrawer({
  projectId,
  options,
}: CreateDrawerProps) {
  if (!projectId) return null

  return (
    <CreateDrawerContent
      projectId={projectId}
      options={options}
    />
  )
}

function CreateDrawerContent({
  projectId,
  options,
}: {
  projectId: string
  options: EngineeringUnitOptions
}) {
  const [open, setOpen] = useState(false)

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button size="sm">
            <Plus className="size-4" />
            新增{ENTITY.label}
          </Button>
        }
      />

      <DrawerContent>
        <div className="mx-auto w-full max-w-3xl">
          <DrawerHeader>
            <DrawerTitle>新增{ENTITY.label}</DrawerTitle>
            <DrawerDescription>
              配置{ENTITY.label}的相关信息。
            </DrawerDescription>
          </DrawerHeader>

          <div className="px-4 pb-6">
            <CreateForm
              projectId={projectId}
              options={options}
              onSuccess={() => setOpen(false)}
              onCancel={() => setOpen(false)}
            />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
