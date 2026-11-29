import type { CylinderLayout, ThrustCylinderConfig } from "../types"

export function resolveCylinderLayouts(
  cylinders: ThrustCylinderConfig[]
): CylinderLayout[] {
  const count = cylinders.length

  if (count === 0) return []

  const step = 360 / count

  return cylinders.map((cylinder, index) => ({
    ...cylinder,
    angleDeg: index * step,
  }))
}