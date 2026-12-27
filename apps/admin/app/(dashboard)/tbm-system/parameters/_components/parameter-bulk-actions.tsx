"use client"

import { useTransition } from "react"
import { useRouter } from "next/dist/client/components/navigation"
import type { ReactTable } from "@tanstack/react-table"
import { type DataTableFeatures } from "@/components/data-table/data-table-features"
import { Button } from "@workspace/ui/components/button"
import { Parameter } from "@workspace/tbm-core/parameter"

import { toast } from "@workspace/ui/components/toast"
import { ENTITY } from "@/lib/tbm/parameter"
import { updateDisabledMany, updateRealdataEnabledMany } from "@/lib/tbm/parameter/action"


interface ParameterBulkActionsProps {
    table: ReactTable<DataTableFeatures, Parameter>
}

export function ParameterBulkActions({
    table,
}: ParameterBulkActionsProps) {
    const router = useRouter()
    const [pending, startTransition] = useTransition()

    const selectedCodes = table
        .getSelectedRowModel()
        .rows
        .map((row) => row.original.code)

    if (selectedCodes.length === 0) return null

    function handleDisabledUpdate(disabled: boolean) {
        startTransition(async () => {
            try {
                await updateDisabledMany(selectedCodes, disabled)

                table.resetRowSelection()
                router.refresh()

                toast.add({
                    type: "success",
                    title: "操作成功",
                    description: `修改${ENTITY.label}状态成功`,
                })
            } catch {
                toast.add({
                    type: "error",
                    title: "操作失败",
                    description: `修改${ENTITY.label}状态失败`,
                })
            }
        })
    }

    function handleRealdataSaveStatusUpdate(enabled: boolean) {
        startTransition(async () => {
            try {
                await updateRealdataEnabledMany(selectedCodes, enabled)

                table.resetRowSelection()
                router.refresh()

                toast.add({
                    type: "success",
                    title: "操作成功",
                    description: `修改${ENTITY.label}状态成功`,
                })
            } catch {
                toast.add({
                    type: "error",
                    title: "操作失败",
                    description: `修改${ENTITY.label}状态失败`,
                })
            }
        })
    }

    return (
        <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">
                已选 {selectedCodes.length} 项
            </span>

            <Button
                size="sm"
                variant="outline"
                disabled={pending}
                onClick={() => handleDisabledUpdate(false)}
            >
                批量启用
            </Button>

            <Button
                size="sm"
                variant="outline"
                disabled={pending}
                onClick={() => handleDisabledUpdate(true)}
            >
                批量禁用
            </Button>
            <Button
                size="sm"
                variant="outline"
                disabled={pending}
                onClick={() => handleRealdataSaveStatusUpdate(true)}
            >
                设为保存
            </Button>
            <Button
                size="sm"
                variant="outline"
                disabled={pending}
                onClick={() => handleRealdataSaveStatusUpdate(false)}
            >
                设为不保存
            </Button>
        </div>
    )
}