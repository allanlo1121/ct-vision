import React from "react"
import { DataTableClient } from "./_components/data-table-client"
import { PageHeader } from "@/components/layout/page-header"

import { parameterThresholdRepository } from "@/lib/tbm/parameter-threshold/repository"


import { ENTITY } from "@/lib/tbm/parameter-threshold"
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface"

export const metadata: Metadata = {
  title: ENTITY.label,
}

interface PageProps {
  searchParams: Promise<{
    subsystemCode?: string
  }>
}

export default async function Page({ searchParams }: PageProps) {
  const { subsystemCode } = await searchParams
  const data = await parameterThresholdRepository.listBySubsystem(
    subsystemCode || null
  )

  return (
    <div className="h-full w-full flex-col">
      <PageHeader title={`${ENTITY.label}管理`} />

      {/* 表格 */}

      <DataTableClient data={data} />
    </div>
  )
}
