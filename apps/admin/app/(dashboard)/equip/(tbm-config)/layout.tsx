import type { ReactNode } from "react"

import { tbmRepository } from "@/lib/equip/tbm/repository"
import { TbmSidebar } from "./_components/tbm-sidebar"

interface LayoutProps {
  children: ReactNode
}

export default async function TbmConfigLayout({ children }: LayoutProps) {
  const tbms = await tbmRepository.findAll()

  return (
    <div className="flex h-full min-h-0 min-w-0 overflow-hidden">
      {/* 所有生产运行页面共用 */}
      <aside className="w-56 shrink-0 overflow-y-auto border-r pr-3">
        <TbmSidebar tbms={tbms} />
      </aside>

      {/* 右侧独立滚动 */}
      <div className="h-full min-h-0 min-w-0 flex-1 overflow-y-auto px-4 pb-4">


        <div className="min-w-0">{children}</div>

      </div>
    </div>
  )
}
