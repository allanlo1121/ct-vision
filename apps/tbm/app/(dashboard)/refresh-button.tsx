"use client"

import { useRouter } from "next/navigation"
import { Button } from "@workspace/ui/components/button"
import { RefreshCw } from "lucide-react"

export function RefreshButton() {
  const router = useRouter()

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => router.refresh()}
    >
      <RefreshCw className="size-4" />
      刷新
    </Button>
  )
}