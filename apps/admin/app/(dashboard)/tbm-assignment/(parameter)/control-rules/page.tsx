
import { DataTableClient } from "./_components/data-table-client"
import { tbmAssignmentRepository } from "@/lib/equip/tbm-assignment/repository"
import { parameterControlRuleRepository } from "@/lib/tbm/parameter-control/repository"

interface PageProps {
  searchParams: Promise<{
    assignmentId?: string
    subsystemCode?: string | null
  }>
}

export default async function Page({ searchParams }: PageProps) {
  const { assignmentId, subsystemCode } = await searchParams

  if (!assignmentId) {
    return <div>请选择施工任务</div>
  }

  // 1. 查询当前施工任务
  const assignment =
    await tbmAssignmentRepository.findById(assignmentId)

  if (!assignment) {
    return <div>施工任务不存在</div>
  }

  const data = await parameterControlRuleRepository.findByAssignmentId(
    assignment.tbm_code,
    subsystemCode ?? null
  )


  return (
    <div className="flex flex-col gap-4">
      <DataTableClient data={data} />
    </div>
  )
}
