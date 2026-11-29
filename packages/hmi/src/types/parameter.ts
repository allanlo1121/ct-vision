export type HmiParameterSeverity =
  | "normal"
  | "warning"
  | "alarm"

export interface HmiParameter {
  value?: number | null

  unit?: string | null

  digits?: number

  severity?: HmiParameterSeverity
}

