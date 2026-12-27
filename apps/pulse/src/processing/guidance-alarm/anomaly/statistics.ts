import type { ParameterSample, ParameterBaseline } from "./types"

export function median(values: readonly number[]): number {
  if (values.length === 0) {
    throw new Error("Cannot calculate median of empty samples")
  }

  const sorted = [...values].sort((a, b) => a - b)

  const middle = Math.floor(sorted.length / 2)

  return sorted.length % 2 === 0
    ? (sorted[middle - 1]! + sorted[middle]!) / 2
    : sorted[middle]!
}

export function calculateMAD(
  values: readonly number[],
  medianValue: number
): number {
  return median(
    values.map((value) =>
      Math.abs(value - medianValue)
    )
  )
}

export function calculateParameterBaseline(
  samples: readonly ParameterSample[]
): ParameterBaseline | null {
  if (samples.length === 0) return null

  const values = samples.map((sample) => sample.value)

  const medianValue = median(values)

  return {
    median: medianValue,
    mad: calculateMAD(values, medianValue),
    min: Math.min(...values),
    max: Math.max(...values),
    lastValue: values[values.length - 1]!,
    sampleCount: values.length,
  }
}