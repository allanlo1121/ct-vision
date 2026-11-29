import { DEFAULT_THRUST_RENDER_CONFIG } from "../configs/default-render-config"
import { getZoneColor } from "./colors"

import { resolveCylinderLayouts } from "./resolve-cylinder-layouts"
import { alignZoneToAngle } from "./zone-layout"

import type {
  ThrustSystemConfig,
  ThrustRenderConfig,
  ShieldLayoutConfig,
  ThrustZoneLayout,
} from "../types"

import { validateShieldLayout } from "./validate-shield-layout"

export function resolveShieldLayout(
  config: ThrustSystemConfig,
  renderConfig?: Partial<ThrustRenderConfig>
): ShieldLayoutConfig {
  const cylinders = resolveCylinderLayouts(config.cylinders)

  const zones: ThrustZoneLayout[] = config.zones.map((zone, index) => ({
    ...zone,
    color: getZoneColor(index),
  }))

  const firstZone = zones[0]

  const layout: ShieldLayoutConfig = {
    ...DEFAULT_THRUST_RENDER_CONFIG,
    ...renderConfig,

    cylinders: firstZone
      ? alignZoneToAngle(cylinders, firstZone.cylinderIds, 0)
      : cylinders,

    zones,
  }

  // 校验生成后的完整布局
  validateShieldLayout(layout)

  return layout
}
