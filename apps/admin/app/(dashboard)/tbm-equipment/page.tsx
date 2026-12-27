// import React from "react"

// import { tbmAssignmentRepository } from "@/lib/tbm/assignment/repository"
// import { tbmParameterRepository } from "@/lib/tbm/tbm-parameter/repository"
// import { DataTableClient } from "./_components/data-table-client"

// interface PageProps {
//   searchParams: Promise<{
//     assignmentId?: string
//     subsystemCode?: string | null
//   }>
// }

// export default async function Page({ searchParams }: PageProps) {
//   const { assignmentId, subsystemCode } = await searchParams

//   if (!assignmentId) {
//     return <div>请选择施工任务</div>
//   }

//   // 1. 查询当前施工任务
//   const assignment = await tbmAssignmentRepository.find(assignmentId)

//   if (!assignment) {
//     return <div>施工任务不存在</div>
//   }

//   const data = await tbmParameterRepository.findByTbmCode(
//     assignment.tbm_code,
//     subsystemCode ?? null
//   )

//   return (
//     <div className="flex flex-col gap-4">
//       <DataTableClient data={data} />
//     </div>
//   )
// }
