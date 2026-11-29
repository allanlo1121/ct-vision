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
    <div className="flex shrink-0 flex-wrap items-center gap-3 rounded-lg border border-border bg-card px-3 py-2">
      <div className="flex items-center gap-2">
        <Monitor className="size-5 text-primary" />

        <span className="text-sm font-semibold">HMI Simulator</span>
      </div>

      <Select
        value={config.tbmCode}
        onValueChange={(value) => {
          if (value) onTbmChange(value)
        }}
      >
        <SelectTrigger className="w-52">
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
    </div>
  )
}
