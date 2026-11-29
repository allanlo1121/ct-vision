import {
  DEFAULT_THRUST_SYSTEM_CONFIG,
  ThrustSystemConfig,
} from "@workspace/hmi/components/thrust"
import { tbm001_thrust_config } from "./tbm001.config"

import { DEFAULT_HMI_LAYOUT } from "@workspace/hmi/dashboard"
import type { ChamberPressureConfig } from "@workspace/hmi/components/chamber-pressure"

export type SimulatorWidgetType =
  | "thrust-system"
  | "cutterhead"
  | "screw-conveyor"
  | "chamber-pressure"
  | "articulation"
  | "guidance"
  | "guidance-deviation"
  | "shield-attitude"
  | "synchronous-grouting"
  | "secondary-grouting"

export interface SimulatorTbmConfig {
  tbmCode: string
  tbmName: string
  model?: string

  systems: {
    // 推进系统结构配置
    thrust: ThrustSystemConfig

    //土仓压力
    chamberPressure?: ChamberPressureConfig

    // 同步注浆通道配置
    synchronousGrouting: {
      channelIds: number[]
    }
  }

  // 当前设备启用的组件
  enabledWidgets: SimulatorWidgetType[]

  // 当前设备默认布局
  layout: typeof DEFAULT_HMI_LAYOUT
}

const DEFAULT_ENABLED_WIDGETS: SimulatorWidgetType[] = [
  "thrust-system",
  "cutterhead",
  "screw-conveyor",
  "chamber-pressure",
  "articulation",
  "guidance",
  "guidance-deviation",
  "shield-attitude",
  "synchronous-grouting",
  "secondary-grouting",
]

export const SIMULATOR_TBM_CONFIGS: SimulatorTbmConfig[] = [
  {
    tbmCode: "demo-001",
    tbmName: "模拟盾构机 01",
    model: "土压平衡盾构",

    systems: {
      thrust: tbm001_thrust_config,

      synchronousGrouting: {
        channelIds: [1, 2, 3, 4, 5, 6],
      },

      chamberPressure: {
        points: [
          { position: 12 },
          { position: 3 },
          { position: 5 },
          { position: 7 },
          { position: 9 },
        ],
      },
    },

    enabledWidgets: DEFAULT_ENABLED_WIDGETS,

    layout: DEFAULT_HMI_LAYOUT,
  },

  {
    tbmCode: "demo-002",
    tbmName: "模拟盾构机 02",
    model: "土压平衡盾构",

    systems: {
      thrust: DEFAULT_THRUST_SYSTEM_CONFIG,
      chamberPressure: {
        points: [
          { position: 12 },
          { position: 3 },
          { position: 5 },
          { position: 7 },
          { position: 9 },
        ],
      },
      synchronousGrouting: {
        channelIds: [1, 2, 3, 4],
      },
    },

    enabledWidgets: DEFAULT_ENABLED_WIDGETS.filter(
      (type) => !["secondary-grouting", "chamber-pressure"].includes(type)
    ),

    layout: DEFAULT_HMI_LAYOUT,
  },
]

export function getSimulatorTbmConfig(
  tbmCode: string
): SimulatorTbmConfig | undefined {
  return SIMULATOR_TBM_CONFIGS.find((config) => config.tbmCode === tbmCode)
}
