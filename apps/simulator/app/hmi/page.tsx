"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { SecondaryGroutingPanel } from "@workspace/hmi/components/grout-system"

import {
  HmiDashboard,
  DEFAULT_HMI_LAYOUT,
  type HmiWidget,
} from "@workspace/hmi/dashboard"

import { OperationOverview } from "@workspace/hmi/components/operation-overview"

import { CutterheadPanel } from "@workspace/hmi/components/cutterhead"

import { ArticulationPanel } from "@workspace/hmi/components/articulation"

import { ChamberPressurePanel } from "@workspace/hmi/components/chamber-pressure"

const ThrustSystemDemo = dynamic(
  () => import("./thrust-system").then((mod) => mod.ThrustSystemDemo),
  {
    ssr: false,
  }
)

const widgets: HmiWidget[] = [
  {
    id: "cutterhead",
    title: "刀盘",
    layout: DEFAULT_HMI_LAYOUT.cutterhead,
    supportedSizes: ["2x4", "2x6", "4x4", "4x6"],
    content: (
      <CutterheadPanel
        rotationStatus="stopped"
        rotationSpeed={0}
        totalTorque={0}
        totalLeftRevolutions={24209}
        totalRightRevolutions={33687}
        copyCutterStroke={0}
        verticalStrokeDifference={-15}
        horizontalStrokeDifference={-7}
      />
    ),
  },
  {
    id: "thrust-system",
    title: "推进系统",
    layout: DEFAULT_HMI_LAYOUT.thrustSystem,
    supportedSizes: ["4x4", "6x6"],
    content: <ThrustSystemDemo />,
  },
  {
    id: "chamber-pressure",
    title: "土仓压力",
    layout: DEFAULT_HMI_LAYOUT.chamberPressure,
    supportedSizes: ["2x2", "4x4"],
    content: (
      <ChamberPressurePanel
        topPressure={2.65}
        leftPressure={2.8}
        rightPressure={2.75}
        bottomLeftPressure={2.69}
        bottomRightPressure={2.65}
      />
    ),
  },
  {
    id: "articulation",
    title: "铰接千斤顶",
    layout: DEFAULT_HMI_LAYOUT.articulation,
    supportedSizes: ["2x2", "4x4"],
    content: (
      <ArticulationPanel
        topStroke={28}
        bottomStroke={40}
        leftStroke={28}
        rightStroke={32}
      />
    ),
  },
  {
    id: "secondary-grouting",
    title: "二次注浆",
    layout: DEFAULT_HMI_LAYOUT.secondaryGrouting,
    supportedSizes: ["4x2", "6x4"],
    content: (
      <SecondaryGroutingPanel
        a={{ flow: 0, pressure: 0, total: 0 }}
        b={{ flow: 0, pressure: 0, total: 0 }}
        a2={{ flow: 0, pressure: 0, total: 0 }}
        b2={{ flow: 0, pressure: 0, total: 0 }}
      />
    ),
  },
]

export default function Page() {
  return (
    <div className="flex h-dvh min-h-0 min-w-0 flex-col gap-2 overflow-hidden">
      {/* 顶部施工状态栏 */}
      <div className="shrink-0">
        <OperationOverview
          logo={
            <Image
              src="/globe.svg"
              alt="中交天和"
              width={64}
              height={64}
              className="h-16 w-auto object-contain"
            />
          }
          ringNo={1017}
          mode="excavation"
          isExcavating
          excavationStartTime="17:19"
          excavationEndTime="00:00"
          totalExcavationMinutes={54}
          actualExcavationMinutes={17}
          actualStroke={1531}
          targetStroke={897}
          currentMileage={53051.205}
          totalDistance={1636.362}
          plcOnline
          hasAlarm
          sampledAt="2025/03/21 18:13:05"
        />
      </div>

      {/* HMI 工作区占满剩余空间 */}
      <div className="min-h-0 min-w-0 flex-1">
        <HmiDashboard widgets={widgets} storageKey="hmi-demo-layout-v3" />
      </div>
    </div>
  )
}
