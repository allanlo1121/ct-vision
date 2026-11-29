"use client"

import { Monitor } from "lucide-react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"

import {
  SIMULATOR_TBM_CONFIGS,
  type SimulatorTbmConfig,
} from "@/lib/tbm/simulator-config"

interface SimulatorToolbarProps {
  config: SimulatorTbmConfig
  onTbmChange: (tbmCode: string) => void
}

export function SimulatorToolbar({
  config,
  onTbmChange,
}: SimulatorToolbarProps) {
  return (
    <header className="flex shrink-0 flex-wrap items-center gap-4 rounded-xl border border-border bg-card px-4 py-3 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10"><Monitor className="size-5 text-primary" /></div>

        <div><h1 className="text-base font-semibold tracking-tight">盾构机仿真工作台</h1><p className="mt-0.5 text-xs text-muted-foreground">HMI Simulator / 设备运行与系统监控</p></div>
      </div>

      <Select
        value={config.tbmCode}
        onValueChange={(value) => {
          if (value) onTbmChange(value)
        }}
      >
        <SelectTrigger aria-label="选择盾构机" className="w-full sm:w-52">
          <SelectValue placeholder="选择盾构机" />
        </SelectTrigger>

        <SelectContent>
          {SIMULATOR_TBM_CONFIGS.map((tbm) => (
            <SelectItem key={tbm.tbmCode} value={tbm.tbmCode}>
              {tbm.tbmName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="ml-auto flex items-center gap-4 text-xs text-muted-foreground">
        <span>设备编号：{config.tbmCode}</span>

        {config.model && <span>设备类型：{config.model}</span>}

        <span>组件数量：{config.enabledWidgets.length}</span>
      </div>
    </header>
  )
}
