"use client"

import { Check, LayoutGrid, RotateCcw } from "lucide-react"

interface HmiDashboardToolbarProps {
  editing: boolean
  onEditingChange: (editing: boolean) => void
  onReset: () => void
}

export function HmiDashboardToolbar({
  editing,
  onEditingChange,
  onReset,
}: HmiDashboardToolbarProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      {editing && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm hover:bg-muted"
        >
          <RotateCcw className="size-3.5" />
          恢复默认布局
        </button>
      )}

      <button
        type="button"
        onClick={() => onEditingChange(!editing)}
        className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-sm font-medium ${
          editing
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background hover:bg-muted"
        } `}
      >
        {editing ? (
          <>
            <Check className="size-4" />
            完成编辑
          </>
        ) : (
          <>
            <LayoutGrid className="size-4" />
            编辑布局
          </>
        )}
      </button>
    </div>
  )
}
