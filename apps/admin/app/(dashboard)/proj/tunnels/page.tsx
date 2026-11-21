import React from "react"
import { DataTableClient } from "./_components/data-table-client"
import { PageHeader } from "@/components/layout/page-header"

import { ENTITY } from "@/lib/proj/tunnel"
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface"

import { tunnelRepository } from "@/lib/proj/tunnel/repository";

export const metadata: Metadata = {
  title: ENTITY.label,
}
interface PageProps {
  searchParams: Promise<{
    unitId?: string
  }>
}

export default async function Page({ searchParams }: PageProps) {
  const { unitId } = await searchParams
  const data = await tunnelRepository.findBySectionId(unitId ?? null)

  return (
    <div className="h-full w-full flex-col">
      <PageHeader title={`${ENTITY.label}管理`} />

      {/* 表格 */}

      <DataTableClient data={data} unitId={unitId ?? null} />
    </div>
  )
}
