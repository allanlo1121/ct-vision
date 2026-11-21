import React from "react"


import { tbmParameterRepository } from "@/lib/tbm/tbm-parameter/repository"
import { DataTableClient } from "./_components/data-table-client"


interface PageProps {
  searchParams: Promise<{
    tbmCode?: string
    subsystemCode?: string
    tab?: string
  }>
}

export default async function Page({ searchParams }: PageProps) {
  const { tbmCode, subsystemCode } = await searchParams

  if (!tbmCode) {
    return null
  }

  const data = await tbmParameterRepository.findByTbmCode(
    tbmCode,
    subsystemCode ?? null
  )


  return (
    <div className="flex flex-col gap-4">

      <DataTableClient data={data} tbmCode={tbmCode} />

    </div>
  )
}
