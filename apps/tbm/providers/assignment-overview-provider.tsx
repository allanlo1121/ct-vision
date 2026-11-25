
"use client"

import {
    createContext,
    useContext,
    useMemo,
    type ReactNode,
} from "react"

// 替换为你项目中实际的 AssignmentOverview 类型
import type { TbmAssignmentContext } from "@workspace/tbm-core/assignment"

interface AssignmentOverviewContextValue {
    assignments: TbmAssignmentContext[]
    getAssignmentByTunnelId: (tunnelId: string) => TbmAssignmentContext | undefined
}

const AssignmentOverviewContext =
    createContext<AssignmentOverviewContextValue | null>(null)

interface AssignmentOverviewProviderProps {
    assignments: TbmAssignmentContext[]
    children: ReactNode
}

export function AssignmentOverviewProvider({
    assignments,
    children,
}: AssignmentOverviewProviderProps) {
    const value = useMemo<AssignmentOverviewContextValue>(() => {
        const assignmentMap = new Map(
            assignments.map((assignment) => [assignment.tunnel_id, assignment])
        )

        return {
            assignments,
            getAssignmentByTunnelId: (tunnelId) => assignmentMap.get(tunnelId),
        }
    }, [assignments])

    return (
        <AssignmentOverviewContext.Provider value={value}>
            {children}
        </AssignmentOverviewContext.Provider>
    )
}

export function useAssignmentOverview() {
    const context = useContext(AssignmentOverviewContext)

    if (!context) {
        throw new Error(
            "useAssignmentOverview must be used within AssignmentOverviewProvider"
        )
    }

    return context
}
