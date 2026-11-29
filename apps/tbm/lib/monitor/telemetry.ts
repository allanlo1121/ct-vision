import catalog from "./parameter-catalog.json"
import type { SimulatorTbmConfig } from "./tbm/simulator-config"

export type Values = Record<string, number | boolean | null>
export interface TelemetryMessage {
  tbmCode: string
  sampledAt: string
  values: Values
}
const definitions = new Map(catalog.map((p) => [p.code, p]))

/** MQTT JSON payload boundary. Invalid values become null; unknown codes are ignored. */
export function parseTelemetry(payload: string): TelemetryMessage {
  const raw = JSON.parse(payload)
  if (
    !raw ||
    typeof raw.tbmCode !== "string" ||
    !Number.isFinite(Date.parse(raw.sampledAt)) ||
    !raw.values ||
    typeof raw.values !== "object" ||
    Array.isArray(raw.values)
  )
    throw new Error("Invalid telemetry envelope")
  const values: Values = {}
  for (const [code, value] of Object.entries(raw.values)) {
    const def = definitions.get(code)
    if (!def || def.is_disabled === "TRUE") continue
    if (value === null) {
      values[code] = null
      continue
    }
    if (def.data_type === "boolean")
      values[code] =
        value === true || value === 1 || value === "1" || value === "true"
          ? true
          : value === false || value === 0 || value === "0" || value === "false"
            ? false
            : null
    else {
      const n =
        typeof value === "number" || (typeof value === "string" && value.trim())
          ? Number(value)
          : NaN
      values[code] =
        Number.isFinite(n) &&
        (def.data_type !== "integer" || Number.isInteger(n))
          ? n
          : null
    }
  }
  return { tbmCode: raw.tbmCode, sampledAt: raw.sampledAt, values }
}

export function createMockMessage(
  tbmCode: string,
  tick: number
): TelemetryMessage {
  const values: Values = {}
  const wave = Math.sin(tick / 8)
  const put = (code: string, value: number | boolean) => {
    if (definitions.has(code))
      values[code] =
        typeof value === "number" ? Number(value.toFixed(2)) : value
  }
  put("b000000001", true)
  put("b000000002", false)
  put("s050100008", 1017)
  put("s050100009", 800 + tick * 0.6)
  put("s050001001", 18000 + wave * 400)
  put("s050009003", 36 + wave * 2)
  put("s050109001", 30 + wave)
  put("s010109001", 1.2 + wave * 0.05)
  put("s010102004", 3200 + wave * 120)
  put("s010111002", true)
  put("s010111003", false)
  put("s070109001", 12 + wave)
  put("s070102001", 85 + wave * 3)
  put("s070201001", 140 + wave * 5)
  for (let i = 0; i < 6; i++) {
    put(`s0500010${19 + i}`, 180 + wave * 5 + i)
    put(`s0500010${10 + i}`, 3000 + wave * 60)
    put(`s0500060${String(5 + i).padStart(2, "0")}`, 800 + tick * 0.6 + i * 3)
    put(`s0500060${20 + i}`, 36 + wave)
    put(`s02090100${i + 1}`, 2.6 + i * 0.03 + wave * 0.05)
    put(`s20031300${i + 3}`, 1200 + tick * 0.5 + i * 20)
  }
  for (let i = 1; i <= 4; i++) {
    put(`s02090600${i}`, 30 + i + wave)
    put(`s200${i}01001`, 4.5 + wave * 0.2)
  }
  put("s200701001", 4.6)
  put("s200701002", 4.7)
  for (const [code, base] of Object.entries({
    s100206003: 8,
    s100206004: -5,
    s100206006: -4,
    s100206007: 3,
    s100206009: 2,
    s100206010: -1,
    s100100006: 10,
    s100100007: -6,
    s100111009: 0.2,
    s100111010: -0.1,
    s100111011: 0.15,
    s100111012: -0.08,
  }))
    put(code, base + wave * 0.1)
  return { tbmCode, sampledAt: new Date().toISOString(), values }
}

export function adaptTelemetry(
  message: TelemetryMessage,
  config: SimulatorTbmConfig
) {
  const n = (code: string, factor = 1) =>
    typeof message.values[code] === "number"
      ? (message.values[code] as number) * factor
      : null
  const b = (code: string) =>
    typeof message.values[code] === "boolean"
      ? (message.values[code] as boolean)
      : undefined
  const point = (h: string, v: string) => ({ horizontal: n(h), vertical: n(v) })
  const guidance = {
    frontPoint: point("s100206003", "s100206004"),
    middlePoint: point("s100206009", "s100206010"),
    rearPoint: point("s100206006", "s100206007"),
  }
  const channels = config.systems.synchronousGrouting.channelIds.map((id) => ({
    key: `no${id}`,
    label: `No.${id}`,
    pressure: n(id <= 4 ? `s200${id}01001` : `s20070100${id - 4}`, 0.1),
    ringTotal: n(`s2003130${String(id + 2).padStart(2, "0")}`, 0.001),
  }))
  return {
    chamberPressure: Object.fromEntries(
      (config.systems.chamberPressure?.points ?? []).map((point, i) => [
        point.position,
        n(`s02090100${i + 1}`),
      ])
    ),
    operation: {
      ringNo: n("s050100008"),
      actualStroke: n("s050100009"),
      mode: b("b000000001")
        ? ("excavation" as const)
        : b("b000000002")
          ? ("erection" as const)
          : ("unknown" as const),
      isExcavating: b("b000000001"),
      sampledAt: message.sampledAt,
    },
    thrust: {
      totalThrust: n("s050001001"),
      averageSpeed: n("s050009003"),
      penetration: n("s050109001"),
      cutterheadRpm: n("s010109001"),
      zones: Object.fromEntries(
        "ABCDEF"
          .split("")
          .map((zone, i) => [
            zone,
            {
              pressure: n(`s0500010${19 + i}`, 0.1),
              thrust: n(`s0500010${10 + i}`),
              stroke: n(`s0500060${String(5 + i).padStart(2, "0")}`),
              speed: n(`s0500060${20 + i}`),
            },
          ])
      ),
    },
    cutterhead: {
      rotationSpeed: n("s010109001"),
      totalTorque: n("s010102004"),
      rotationStatus: b("s010111002")
        ? ("left" as const)
        : b("s010111003")
          ? ("right" as const)
          : ("unknown" as const),
    },
    screwConveyor: {
      rotationSpeed: n("s070109001"),
      totalTorque: n("s070102001"),
      rotationPressure: n("s070201001", 0.1),
    },
    guidance,
    deviation: {
      ...guidance,
      predictedHorizontal: n("s100100006"),
      predictedVertical: n("s100100007"),
    },
    attitude: {
      frontShield: { pitch: n("s100111009"), roll: n("s100111010") },
      rearShield: { pitch: n("s100111011"), roll: n("s100111012") },
    },
    articulation: {
      topStroke: n("s020906001"),
      bottomStroke: n("s020906002"),
      leftStroke: n("s020906003"),
      rightStroke: n("s020906004"),
    },
    channels,
  }
}
export type SimulatorRealtimeData = ReturnType<typeof adaptTelemetry>
