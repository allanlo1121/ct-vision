"use client"

import { HardHat } from "lucide-react"


import { cn } from "cn"
import { useQueryNavigation } from "@/hooks/use-query-navigation"
import { TbmAssignmentSidebarItem } from "@/lib/equip/tbm-assignment/types"

interface Props {
  tbmAssignments: TbmAssignmentSidebarItem[]
}

export function TbmAssignmentSidebar({ tbmAssignments }: Props) {
  const { navigate, searchParams } = useQueryNavigation()

  const selectedId = searchParams.get("assignmentId")

  return (
    <div className="rounded-lg border bg-card p-2">
      <div className="px-3 py-2 text-sm font-semibold">TBM施工</div>

      <nav aria-label="选择施工中的TBM" className="flex flex-col gap-1">
        {tbmAssignments.map((item) => {
          const active = selectedId === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate({ assignmentId: item.id })}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                active && "bg-primary/10 font-medium text-primary"
              )}
            >
              <HardHat
                className={cn(
                  "size-4 shrink-0",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              />

              <span className="min-w-0 flex-1 truncate">
                {item.tbm_name ?? item.tbm_code}
                {" - "}
                {item.tunnel_name ?? "未命名隧道"}</span>
            </button>
          )
        })}

        {tbmAssignments.length === 0 && (
          <p className="px-3 py-4 text-center text-sm text-muted-foreground">
            暂无施工中的TBM
          </p>
        )}
      </nav>
    </div>
  )
}
