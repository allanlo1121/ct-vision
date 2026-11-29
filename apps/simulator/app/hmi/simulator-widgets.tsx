"use client"

import dynamic from "next/dynamic"

import { DEFAULT_HMI_LAYOUT, type HmiWidget } from "@workspace/hmi/dashboard"

import {
  SecondaryGroutingPanel,
  SynchronousGroutingPanel,
} from "@workspace/hmi/components/grout-system"

import { CutterheadPanel } from "@workspace/hmi/components/cutterhead"
import { ArticulationPanel } from "@workspace/hmi/components/articulation"
import { ChamberPressurePanel } from "@workspace/hmi/components/chamber-pressure"
import {
  GuidancePanel,
  GuidanceDeviationPanel,
  ShieldAttitudePanel,
} from "@workspace/hmi/components/guidance"
import { ScrewConveyorPanel } from "@workspace/hmi/components/screw-conveyor"

import { simulatorData } from "./simulator-data"

import {
  ThrustSystem,
  DEFAULT_SHIELD_LAYOUT,
  adaptThrustRealtimeData,
} from "@workspace/hmi/systems/thrust"


export const simulatorWidgets: HmiWidget[] = [
  {
    id: "cutterhead",
    title: "刀盘",
    layout: DEFAULT_HMI_LAYOUT.cutterhead,
    supportedSizes: ["2x4", "2x6", "4x4", "4x6"],
    content: <CutterheadPanel {...simulatorData.cutterhead} />,
  },

  {
    id: "thrust-system",
    title: "推进系统",
    layout: DEFAULT_HMI_LAYOUT.thrustSystem,
    supportedSizes: ["4x4", "6x6", "8x8"],
    content: (
      <ThrustSystem
        layout={DEFAULT_SHIELD_LAYOUT}
        data={{ ...simulatorData.thrustSystem }}
      />
    ),
  },

  {
    id: "chamber-pressure",
    title: "土仓压力",
    layout: DEFAULT_HMI_LAYOUT.chamberPressure,
    supportedSizes: ["2x2", "4x4"],
    content: <ChamberPressurePanel {...simulatorData.chamberPressure} />,
  },

  {
    id: "articulation",
    title: "铰接千斤顶",
    layout: DEFAULT_HMI_LAYOUT.articulation,
    supportedSizes: ["2x2", "4x4"],
    content: <ArticulationPanel {...simulatorData.articulation} />,
  },

  //   {
  //     id: "secondary-grouting",
  //     title: "二次注浆",
  //     layout: DEFAULT_HMI_LAYOUT.secondaryGrouting,
  //     supportedSizes: ["4x2", "6x4"],
  //     content: <SecondaryGroutingPanel {...simulatorData.secondaryGrouting} />,
  //   },

  {
    id: "synchronous-grouting",
    title: "同步注浆",
    layout: DEFAULT_HMI_LAYOUT.synchronousGrouting,
    supportedSizes: ["6x2", "8x2"],
    content: (
      <SynchronousGroutingPanel {...simulatorData.synchronousGrouting} />
    ),
  },
  {
    id: "guidance",
    title: "导向姿态",
    layout: DEFAULT_HMI_LAYOUT.guidance,
    supportedSizes: ["4x4", "6x4"],
    content: (
      <GuidancePanel
        frontPoint={{ horizontal: -3, vertical: -14 }}
        middlePoint={{ horizontal: -3, vertical: -21 }}
        rearPoint={{ horizontal: 0, vertical: -22 }}
      />
    ),
  },
  {
    id: "guidance-deviation",
    title: "轴线偏差",
    layout: DEFAULT_HMI_LAYOUT.guidanceDeviation,
    supportedSizes: ["4x4", "6x4"],
    content: (
      <GuidanceDeviationPanel
        frontPoint={{ horizontal: -3, vertical: -14 }}
        middlePoint={{ horizontal: -3, vertical: -21 }}
        rearPoint={{ horizontal: 0, vertical: -22 }}
        predictedHorizontal={-3}
        predictedVertical={-8}
        predictionDistance={5}
      />
    ),
  },
  {
    id: "screw-conveyor",
    title: "螺旋机",
    layout: DEFAULT_HMI_LAYOUT.screwConveyor,
    supportedSizes: ["2x4"],
    content: <ScrewConveyorPanel {...simulatorData.screwConveyor} />,
  },
  {
    id: "shield-attitude",
    title: "盾体姿态",
    layout: DEFAULT_HMI_LAYOUT.shieldAttitude,
    supportedSizes: ["4x4", "6x4"],
    content: (
      <ShieldAttitudePanel
        frontShield={simulatorData.shieldAttitude.frontShield}
        rearShield={simulatorData.shieldAttitude.rearShield}
      />
    ),
  },
]
