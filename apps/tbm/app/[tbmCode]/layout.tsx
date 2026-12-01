// app/(dashboard)/layout.tsx

import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { getCurrentAuthContext } from "@workspace/auth/server"

import { AppSidebar } from "./_components/app-sidebar"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@workspace/ui/components/sidebar"
import { Separator } from "@workspace/ui/components/separator"
import { DashboardBreadcrumbs } from "./_components/dashboard-breadcrumbs"

import { buildMenuTree } from "@workspace/system/menu"

import { getAccessibleTunnelScope } from "@/lib/iam/repo"
import { AssignmentOverviewProvider } from "@/providers/assignment-overview-provider"
import { menuRepository } from "@/lib/navigation/repository"
import { listAccessibleTbmAssignments } from "@/lib/assignment/services"
import { tbmAssignmentRepository } from "@/lib/assignment/repository"
import { TbmMqttProvider } from "@/features/monitor/providers/tbm-mqtt-provider"

interface DashboardLayoutProps {
  children: React.ReactNode
  params: Promise<{
    tbmCode: string
  }>
}

export default function DashboardLayout({
  children,
  params,
}: DashboardLayoutProps) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <DashboardContent params={params}>{children}</DashboardContent>
    </Suspense>
  )
}

async function DashboardContent({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ tbmCode: string }>
}) {
  const { tbmCode } = await params
  await connection()

  const authContext = await getCurrentAuthContext()

  if (!authContext) {
    redirect("/auth/login")
  }

  const scope = await getAccessibleTunnelScope()

  const assignments = await listAccessibleTbmAssignments(
    scope,
    tbmAssignmentRepository
  )

  const menus = await menuRepository.findByAppCode("tbm")

  const menuTree = buildMenuTree(
    menus.map((menu) => ({
      ...menu,
      path_url: menu.path_url
        ? `/${encodeURIComponent(tbmCode)}${menu.path_url}`
        : menu.path_url,
    }))
  )

  return (
    <TbmMqttProvider>
      <AssignmentOverviewProvider assignments={assignments}>
        <SidebarProvider>
          <AppSidebar menus={menuTree} authUser={authContext.user} />
          <SidebarInset className="flex h-dvh min-h-0 flex-col overflow-hidden">
            <header className="flex h-16 shrink-0 items-center gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
              <SidebarTrigger className="-ml-1" />

              <Separator
                orientation="vertical"
                className="mr-2 data-vertical:h-4 data-vertical:self-center"
              />

              <DashboardBreadcrumbs menus={menuTree} />
            </header>

            <main className="min-h-0 min-w-0 flex-1 overflow-auto px-4 pt-4">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
      </AssignmentOverviewProvider>
    </TbmMqttProvider>
  )
}

function DashboardLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-muted-foreground">正在加载盾构工作台...</p>
    </div>
  )
}
