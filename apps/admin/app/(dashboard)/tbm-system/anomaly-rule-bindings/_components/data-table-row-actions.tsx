"use client"

import { type Row, type RowData } from "@tanstack/react-table"

import { MoreHorizontal } from "lucide-react"
import { ENTITY } from "@/lib/tbm/parameter-control-default"

import { Button } from "@workspace/ui/components/button"
import { useState } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

import { type DataTableFeatures } from "@/components/data-table/data-table-features"
// import { UpdateDrawer } from "./update-drawer"
import { Can } from "@workspace/auth/components"
import { toast } from "@workspace/ui/components/toast"
import { useRouter } from "next/navigation"
import { remove, setEnabled } from "@/lib/tbm/parameter-control-default/action"
// import { CreateDrawer } from "./create-drawer"
import { anomalyRuleBindingWithRuleSchema } from "@workspace/tbm-core/parameter"

interface DataTableRowActionsProps<TData extends RowData> {
  row: Row<DataTableFeatures, TData>
}

export function DataTableRowActions<TData extends RowData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const rowData = anomalyRuleBindingWithRuleSchema.parse(row.original)

  const [createOpen, setCreateOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const router = useRouter()

  async function handleToggleEnabled() {
    if (isUpdating) return

    setIsUpdating(true)

    try {
      const result = await setEnabled(rowData.id!, {
        is_enabled: !rowData.is_enabled,
      })

      if (!result.success) {
        toast.add({
          type: "error",
          title: "操作失败",
          description: result.message,
        })
        return
      }

      toast.add({
        type: "success",
        title: rowData.is_enabled
          ? `${ENTITY.label}已禁用`
          : `${ENTITY.label}已启用`,
      })

      router.refresh()
    } catch (error) {
      console.error(`修改${ENTITY.label}状态失败:`, error)

      toast.add({
        type: "error",
        title: "操作失败",
        description: `修改${ENTITY.label}状态失败`,
      })
    } finally {
      setIsUpdating(false)
    }
  }

  async function handleDelete() {
    if (isUpdating) return

    setIsUpdating(true)

    try {
      const result = await remove(rowData.id!)

      if (!result.success) {
        toast.add({
          type: "error",
          title: "操作失败",
          description: result.message,
        })
        return
      }

      toast.add({
        type: "success",
        title: `${ENTITY.label}已删除`,
      })

      router.refresh()
    } catch (error) {
      console.error(`删除${ENTITY.label}失败:`, error)

      toast.add({
        type: "error",
        title: "操作失败",
        description: `删除${ENTITY.label}失败`,
      })
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="size-8 data-[state=open]:bg-muted"
            />
          }
        >
          <MoreHorizontal />
          <span className="sr-only">打开</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          <DropdownMenuItem>收藏</DropdownMenuItem>

          <DropdownMenuSeparator />
          {/* <Can permission={{ module: "tbm", action: "write" }}>

            <DropdownMenuItem onClick={() => setCreateOpen(true)}>
              创建规则
            </DropdownMenuItem>
          </Can> */}
          {/*   {rowData.id != null && (
            <Can permission={{ module: "tbm", action: "write" }}>
             <DropdownMenuItem onClick={() => setEditOpen(true)}>
                编辑
              </DropdownMenuItem> */}
          {/* <DropdownMenuItem
                disabled={isUpdating}
                onClick={handleToggleEnabled}
              >
                {rowData.is_enabled ? "禁用" : "启用"}
              </DropdownMenuItem>

              <DropdownMenuItem onClick={handleDelete} variant="destructive">
                去除规则
                <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
              </DropdownMenuItem>
            </Can>
          )} */}
        </DropdownMenuContent>
      </DropdownMenu>
      {/* <UpdateDrawer
        row={rowData}
        open={editOpen}
        onOpenChange={setEditOpen}
      />
      <CreateDrawer parameterCode={rowData.parameter_code} /> */}
    </>
  )
}
