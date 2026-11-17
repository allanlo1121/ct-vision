import type { ReactNode } from "react"

import { listTbmAssignmentSidebarItems } from "@/lib/equip/tbm-assignment/repository"
import { TbmAssignmentSidebar } from "./_components/tbm-assignment-sidebar"

interface LayoutProps {
  children: ReactNode
}

export default async function TbmOperationLayout({ children }: LayoutProps) {
  const tbms = await listTbmAssignmentSidebarItems()

  return (
    <div className="flex h-full min-h-0 min-w-0 overflow-hidden">
      {/* 所有生产运行页面共用 */}
      <aside className="w-56 shrink-0 overflow-y-auto border-r pr-3">
        <TbmAssignmentSidebar tbmAssignments={tbms} />
      </aside>

      {/* 子页面内容区域 */}
      <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden pl-4">
        {children}
      </main>
    </div>
  )
}
