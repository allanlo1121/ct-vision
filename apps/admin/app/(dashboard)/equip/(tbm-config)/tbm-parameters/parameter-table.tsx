import { tbmParameterRepository } from "@/lib/tbm/tbm-parameter/repository"
import { DataTableClient } from "./_components/data-table-client"

interface Props {
  tbmCode: string
  subsystemCode?: string | null
}

export async function ParameterTable({
  tbmCode,
  subsystemCode = null,
}: Props) {
  const data = await tbmParameterRepository.findByTbmCode(
    tbmCode,
    subsystemCode
  )

  return (
    <div className="flex flex-col gap-4">
      <DataTableClient data={data} tbmCode={tbmCode}  />
    </div>
  )
}
