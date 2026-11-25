"use client"

import { useParams } from "next/navigation"

import { useTbmRealtime } from "@/features/monitor/hooks/use-tbm-realtime"
import { TbmRealtimeStatus } from "@/features/monitor/components/tbm-realtime-status"

export function TbmMonitor() {
  const { tbmCode } = useParams<{ tbmCode: string }>()
  
  const {
    data,
    status,
    subscribed,
    isStale,
    error,
  } = useTbmRealtime(tbmCode)

  return (
    <div className="space-y-4">
      <TbmRealtimeStatus
        status={status}
        subscribed={subscribed}
        isStale={isStale}
        error={error}
      />

      <pre className="max-h-96 overflow-auto rounded-lg border p-4 text-xs">
        {JSON.stringify(data?.payload ?? null, null, 2)}
      </pre>
    </div>
  )
}