import { Suspense } from "react"
import { connection } from "next/server"

import { getAccessibleTunnelScope } from "@/lib/iam/repo"
import { listAccessibleTbmAssignments } from "@/lib/assignment/services"
import { tbmAssignmentRepository } from "@/lib/assignment/repository"
import { ringPhaseRepo } from "@/lib/ring-phase/repository"

import AssignmentList from "./assignment-list"

export default function DashboardPage() {
    return (
        <Suspense fallback={<div>正在加载盾构设备...</div>}>
            <DashboardContent />
        </Suspense>
    )
}

async function DashboardContent() {
    await connection()

    const scope = await getAccessibleTunnelScope()

    const assignments = await listAccessibleTbmAssignments(
        scope,
        tbmAssignmentRepository
    )

    const summaries = (
        await Promise.all(
            assignments.map((assignment) =>
                ringPhaseRepo.findLatestByAssignmentId(assignment.id)
            )
        )
    ).filter((item) => item !== null)

    const summaryMap = new Map(
        summaries.map((summary) => [summary.assignment_id, summary])
    )

    // 所有卡片使用同一个统计时间
    const now = new Date()

    const items = assignments.map((assignment) => ({
        assignment,
        summary: summaryMap.get(assignment.id) ?? null,
        now,
    }))

    return <AssignmentList items={items} />
}