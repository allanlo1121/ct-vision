import type { ReactNode } from "react"

import { subsystemRepository } from "@/lib/tbm/subsystem/repository"
import { ParameterNav } from "./_components/parameter-nav"
import { SubsystemSidebar } from "./_components/subsystem-sidebar"

interface LayoutProps {
  children: ReactNode
}
export default async function ParameterLayout({ children }: LayoutProps) {
  const subsystems = await subsystemRepository.findAll()

  return (
    <div className="flex h-full min-h-0 min-w-0 overflow-hidden">
      {/* 左侧独立滚动 */}
      <aside className="h-full min-h-0 w-56 shrink-0 overflow-y-auto border-r pr-3">
        <SubsystemSidebar subsystems={subsystems} />
      </aside>

      {/* 右侧独立滚动 */}
      <div className="h-full min-h-0 min-w-0 flex-1 overflow-y-auto px-4 pb-4">


        <div className="min-w-0">{children}</div>

      </div>
    </div>
  )
}
