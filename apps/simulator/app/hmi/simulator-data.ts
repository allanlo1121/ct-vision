import type { OperationMode } from "@workspace/hmi/components/operation-overview"
import type { CutterheadRotationStatus } from "@workspace/hmi/components/cutterhead"

export const simulatorData = {
  operation: {
    ringNo: 1017,
    mode: "excavation" as OperationMode,
    isExcavating: true,
    excavationStartTime: "17:19",
    excavationEndTime: "00:00",
    totalExcavationMinutes: 54,
    actualExcavationMinutes: 17,
    actualStroke: 1531,
    targetStroke: 897,
    currentMileage: 53051.205,
    totalDistance: 1636.362,
    plcOnline: true,
    hasAlarm: true,
    sampledAt: "2025/03/21 18:13:05",
  },

  cutterhead: {
    rotationStatus: "left" as CutterheadRotationStatus,
    rotationSpeed: 0,
    totalTorque: 0,
    totalLeftRevolutions: 24209,
    totalRightRevolutions: 33687,
    copyCutterStroke: 0,
    verticalStrokeDifference: -15,
    horizontalStrokeDifference: -7,
  },

  chamberPressure: {
    topPressure: 2.65,
    leftPressure: 2.8,
    rightPressure: 2.75,
    bottomLeftPressure: 2.69,
    bottomRightPressure: 2.65,
  },

  articulation: {
    topStroke: 28,
    bottomStroke: 40,
    leftStroke: 28,
    rightStroke: 32,
  },

  secondaryGrouting: {
    a: { flow: 0, pressure: 0, total: 0 },
    b: { flow: 0, pressure: 0, total: 0 },
    a2: { flow: 0, pressure: 0, total: 0 },
    b2: { flow: 0, pressure: 0, total: 0 },
  },

  synchronousGrouting: {
    channels: [
      { key: "no1", pressure: 0.47, ringTotal: 1.9 },
      { key: "no2", pressure: 0.45, ringTotal: 1.88 },
      { key: "no3", pressure: 0.13, ringTotal: 1.9 },
      { key: "no4", pressure: 0.48, ringTotal: 1.98 },
      { key: "no5", pressure: 0.43, ringTotal: 0 },
      { key: "no6", pressure: 0, ringTotal: 0 },
    ],
    total: 7.66,
  },
  screwConveyor: {
    rotationStatus: "stopped" as const,
    rotationSpeed: 0,
    totalTorque: 0,
    frontPressure: 2.24,
    rearPressure: 0.02,
    rotationPressure: 0,
    gate1Opening: 0,
    gate2Opening: 55,
  },
  shieldAttitude: {
    frontShield: { pitch: 10, roll: 5 },
    rearShield: { pitch: -5, roll: 2 },
  },
}
