import type { HmiWidget } from "@workspace/hmi/dashboard"

import { ThrustSystem } from "@workspace/hmi/components/thrust"

import { CutterheadPanel } from "@workspace/hmi/components/cutterhead"

import { ScrewConveyorPanel } from "@workspace/hmi/components/screw-conveyor"

import { ChamberPressurePanel } from "@workspace/hmi/components/chamber-pressure"

import { ArticulationPanel } from "@workspace/hmi/components/articulation"

import {
  GuidancePanel,
  GuidanceDeviationPanel,
  ShieldAttitudePanel,
} from "@workspace/hmi/components/guidance"

import {
  SynchronousGroutingPanel,
  SecondaryGroutingPanel,
} from "@workspace/hmi/components/grout-system"

import type { SimulatorTbmConfig } from "@/lib/monitor/tbm/simulator-config"
import type { SimulatorRealtimeData } from "@/lib/monitor/telemetry"

export function createSimulatorWidgets(
  config: SimulatorTbmConfig,
  data?: SimulatorRealtimeData
): HmiWidget[] {
  const { systems, layout, enabledWidgets } = config

  const widgets: HmiWidget[] = [
    // 推进系统
    {
      id: "thrust-system",
      title: "推进系统",
      layout: layout.thrustSystem,
      supportedSizes: ["6x8", "6x6", "8x8"],
      content: <ThrustSystem config={systems.thrust} data={data?.thrust} />,
    },

    // 刀盘
    {
      id: "cutterhead",
      title: "刀盘",
      layout: layout.cutterhead,
      supportedSizes: ["2x4", "2x6", "4x4"],
      content: <CutterheadPanel {...data?.cutterhead} />,
    },

    // 螺旋机
    {
      id: "screw-conveyor",
      title: "螺旋机",
      layout: layout.screwConveyor,
      supportedSizes: ["2x4", "2x6", "4x4"],
      content: <ScrewConveyorPanel {...data?.screwConveyor} />,
    },
    //导向
    {
      id: "guidance",
      title: "导向",
      layout: layout.guidance,
      supportedSizes: ["4x4", "6x6", "8x8"],
      content: <GuidancePanel hideHeader {...data?.guidance} />,
    },
    {
      id: "guidance-deviation",
      title: "导向偏差",
      layout: layout.guidanceDeviation,
      supportedSizes: ["4x4", "4x6"],
      content: <GuidanceDeviationPanel hideHeader {...data?.deviation} />,
    },

    // 铰接千斤顶
    {
      id: "articulation",
      title: "铰接千斤顶",
      layout: layout.articulation,
      supportedSizes: ["2x2", "2x3"],
      content: <ArticulationPanel {...data?.articulation} />,
    },

    // 姿态角
    {
      id: "shield-attitude",
      title: "姿态角",
      layout: layout.shieldAttitude,
      supportedSizes: ["2x2", "4x2", "4x4"],
      content: <ShieldAttitudePanel {...data?.attitude} />,
    },

    // 二次注浆
    {
      id: "secondary-grouting",
      title: "二次注浆",
      layout: layout.secondaryGrouting,
      supportedSizes: ["4x2", "6x2", "4x4"],
      content: <SecondaryGroutingPanel />,
    },
  ]

  // 土仓压力
  if (systems.chamberPressure) {
    widgets.push({
      id: "chamber-pressure",
      title: "土仓压力",
      layout: layout.chamberPressure,
      supportedSizes: ["2x2", "2x3"],
      content: (
        <ChamberPressurePanel
          config={systems.chamberPressure}
          data={data?.chamberPressure}
        />
      ),
    })
  }

  // 同步注浆
  if (systems.synchronousGrouting) {
    widgets.push({
      id: "synchronous-grouting",
      title: "同步注浆",
      layout: layout.synchronousGrouting,
      supportedSizes: ["4x2", "6x2", "8x2"],
      content: (
        <SynchronousGroutingPanel
          channels={
            data?.channels ??
            systems.synchronousGrouting.channelIds.map((id) => ({
              key: `no${id}`,
              label: `No.${id}`,
            }))
          }
        />
      ),
    })
  }

  // 根据设备配置筛选需要显示的组件
  return widgets.filter((widget) =>
    enabledWidgets.some((type) => type === widget.id)
  )
}
