// "use client"

// import { DEFAULT_HMI_LAYOUT, type HmiWidget } from "@workspace/hmi/dashboard"

// import {
//   SecondaryGroutingPanel,
//   SynchronousGroutingPanel,
// } from "@workspace/hmi/components/grout-system"

// import { CutterheadPanel } from "@workspace/hmi/components/cutterhead"
// import { ArticulationPanel } from "@workspace/hmi/components/articulation"
// import { ChamberPressurePanel } from "@workspace/hmi/components/chamber-pressure"
// import {
//   GuidancePanel,
//   GuidanceDeviationPanel,
//   ShieldAttitudePanel,
// } from "@workspace/hmi/components/guidance"
// import { ScrewConveyorPanel } from "@workspace/hmi/components/screw-conveyor"

// import {
//   ThrustSystem
// } from "@workspace/hmi/components/thrust"
// import { useMockThrustData } from "@/mocks/use-mock-thrust-data"

// import { SimulatorTbmConfig } from "@/lib/tbm/simulator-config"
// import { simulatorData } from "@/lib/realdata/simulator-data"

// export function useSimulatorWidgets(config: SimulatorTbmConfig): HmiWidget[] {


//   const synchronousGroutingData = {
//     ...simulatorData.synchronousGrouting,

//     channels: simulatorData.synchronousGrouting.channels.filter((channel) =>
//       config.systems.synchronousGrouting.channelIds.some(
//         (id) => channel.key === `no${id}`
//       )
//     ),
//   }

//   return [
//     {
//       id: "thrust-system",
//       title: "推进系统",
//       layout: DEFAULT_HMI_LAYOUT.thrustSystem,
//       supportedSizes: ["4x4", "6x6", "8x8"],
//       content: <ThrustSystem layout={thrustLayout} data={thrustData} />,
//     },
//     {
//       id: "synchronous-grouting",
//       title: "同步注浆",
//       layout: config.layout.synchronousGrouting,
//       supportedSizes: ["4x2", "6x2", "8x2"],
//       content: <SynchronousGroutingPanel {...synchronousGroutingData} />,
//     },
//   ]
// }
