"use client"

import { useMemo, useState } from "react"

import { HmiDashboard } from "@workspace/hmi/dashboard"

import { SimulatorToolbar } from "./simulator-toolbar"

import {
  SIMULATOR_TBM_CONFIGS,
  getSimulatorTbmConfig,
} from "@/lib/tbm/simulator-config"

import { createSimulatorWidgets } from "./create-simulator-widgets"

export default function Page() {
  // 当前选中的盾构机
  const [tbmCode, setTbmCode] = useState(
    SIMULATOR_TBM_CONFIGS[0]?.tbmCode ?? ""
  )

  // 获取当前盾构机配置
  const config = useMemo(
    () => getSimulatorTbmConfig(tbmCode),
    [tbmCode]
  )

  // 根据配置初始化 Widgets
  const widgets = useMemo(
    () => (config ? createSimulatorWidgets(config) : []),
    [config]
  )

  if (!config) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        未找到盾构机配置
      </div>
    )
  }

  return (
    <div className="flex h-dvh min-h-0 min-w-0 flex-col gap-2 overflow-hidden">
      {/* 顶部工具栏 */}
      <SimulatorToolbar
        config={config}
        onTbmChange={setTbmCode}
      />

      {/* HMI 工作区 */}
      <div className="min-h-0 min-w-0 flex-1">
        <HmiDashboard
          key={config.tbmCode}
          widgets={widgets}
          storageKey={`hmi-simulator-${config.tbmCode}-v1`}
        />
      </div>
    </div>
  )
}