import { HmiParameter } from "@workspace/hmi"

interface ParameterDefinition {
  code: string
  unit?: string | null
  digits?: number
}

export function resolveHmiParameter(
  code: string,
  values: Record<string, unknown>,
  parameters: Record<string, ParameterDefinition>
): HmiParameter {
  const definition = parameters[code]
  const value = values[code]

  return {
    value: typeof value === "number" && Number.isFinite(value) ? value : null,

    unit: definition?.unit,

    digits: definition?.digits,
  }
}
