// app/(dashboard)/layout.tsx

import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { getCurrentAuthContext } from "@workspace/auth/server"

import { getAccessibleTunnelScope } from "@/lib/iam/repo"
import { AssignmentOverviewProvider } from "@/providers/assignment-overview-provider"
import { listAccessibleTbmAssignments } from "@/lib/assignment/services"
import { tbmAssignmentRepository } from "@/lib/assignment/repository"
import { TbmMqttProvider } from "@/features/monitor/providers/tbm-mqtt-provider"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <Suspense fallback={<DashboardLoading />}>
            <DashboardContent>
                {children}
            </DashboardContent>
        </Suspense>
    )
}

async function DashboardContent({
    children,
}: {
    children: React.ReactNode
}) {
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

    return (
        <TbmMqttProvider>
            <AssignmentOverviewProvider assignments={assignments}>
                {children}
            </AssignmentOverviewProvider>
        </TbmMqttProvider>
    )
}

function DashboardLoading() {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <p className="text-sm text-muted-foreground">
                正在加载盾构工作台...
            </p>
        </div>
    )
}
