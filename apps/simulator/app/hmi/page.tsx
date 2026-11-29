"use client"

import { HmiDashboard } from "@workspace/hmi/dashboard"

import { SimulatorOverview } from "./simulator-overview"
import { simulatorWidgets } from "./simulator-widgets"

export default function Page() {
  return (
    <div className="flex h-dvh min-h-0 min-w-0 flex-col gap-2 overflow-hidden">
      {/* 顶部施工状态栏 */}
      <div className="shrink-0">
        <SimulatorOverview />
      </div>

      {/* HMI 工作区 */}
      <div className="min-h-0 min-w-0 flex-1">
        <HmiDashboard
          widgets={simulatorWidgets}
          storageKey="hmi-demo-layout-v4"
        />
      </div>
    </div>
  )
}
