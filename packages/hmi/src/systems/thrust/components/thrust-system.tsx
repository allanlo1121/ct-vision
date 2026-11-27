"use client"

import { useMemo, useState } from "react"

import { ParameterValue } from "../../../primitives/parameter-value"

import { ShieldBody } from "./shield-body"
import { ThrustCylinder } from "./thrust-cylinder"
import { ThrustZoneArc } from "./thrust-zone-arc"
import { ThrustZoneValues } from "./thrust-zone-values"

import {
  createCylinderZoneMap,
  resolveThrustZones,
  validateShieldLayout,
} from "../utils"

import { DEFAULT_SHIELD_LAYOUT } from "../configs/default-layout"

import type { ShieldLayoutConfig, ThrustRealtimeData } from "../types"
import { RotationIndicator } from "../../../primitives/rotation-indicator"

export type ThrustSystemProps = {
  layout?: ShieldLayoutConfig
  data?: ThrustRealtimeData

  className?: string

  showZoneArcs?: boolean
  showZoneValues?: boolean
  showSummary?: boolean
  showRotationIndicator?: boolean

  selectedZoneCode?: string | null
  selectedCylinderId?: number | null

  onZoneSelect?: (zoneCode: string | null) => void
  onCylinderSelect?: (cylinderId: number | null) => void
}

export function ThrustSystem({
  layout = DEFAULT_SHIELD_LAYOUT,
  data,

  className,

  showZoneArcs = true,
  showZoneValues = true,
  showSummary = true,
  showRotationIndicator = true,

  selectedZoneCode,
  selectedCylinderId,

  onZoneSelect,
  onCylinderSelect,
}: ThrustSystemProps) {
  const [internalZone, setInternalZone] = useState<string | null>(null)

  const [internalCylinder, setInternalCylinder] = useState<number | null>(null)

  const isZoneControlled = selectedZoneCode !== undefined

  const isCylinderControlled = selectedCylinderId !== undefined

  const requestedZone = isZoneControlled ? selectedZoneCode : internalZone

  const requestedCylinder = isCylinderControlled
    ? selectedCylinderId
    : internalCylinder

  /**
   * 布局仅在 layout 改变时重新计算。
   * MQTT 实时数据更新时不重新计算几何布局。
   */
  const { zones, cylinderZoneMap, extent } = useMemo(() => {
    validateShieldLayout(layout)

    const zones = resolveThrustZones(layout)

    const cylinderExtent = Math.max(
      ...layout.cylinders.map(
        (cylinder) =>
          (cylinder.distributionRadius ?? layout.distributionRadius) +
          (cylinder.radius ?? layout.cylinderRadius) +
          8
      )
    )

    const zoneArcExtent = (layout.zoneArcRadius ?? layout.bodyRadius + 14) + 40

    const zoneValuesExtent = Math.max(
      0,
      ...zones.map((zone) => {
        if (zone.labelPosition) {
          return Math.max(
            Math.abs(zone.labelPosition.x) + 58,
            Math.abs(zone.labelPosition.y) + 45
          )
        }

        return (layout.zoneValuesRadius ?? layout.bodyRadius * 0.54) + 58
      })
    )

    return {
      zones,

      cylinderZoneMap: createCylinderZoneMap(zones),

      extent:
        Math.max(
          layout.bodyRadius,
          cylinderExtent,
          zoneArcExtent,
          zoneValuesExtent
        ) + 8,
    }
  }, [layout])

  // 避免切换布局后仍选中不存在的分区或油缸
  const activeZone =
    requestedZone && zones.some((zone) => zone.code === requestedZone)
      ? requestedZone
      : null

  const activeCylinder = layout.cylinders.some(
    (cylinder) => cylinder.id === requestedCylinder
  )
    ? requestedCylinder
    : null

  // 使用以 0,0 为圆心的 SVG 坐标系
  const cx = 0
  const cy = 0

  const zoneArcRadius = layout.zoneArcRadius ?? layout.bodyRadius + 14

  const zoneValuesRadius = layout.zoneValuesRadius ?? layout.bodyRadius * 0.54

  function updateZone(code: string | null) {
    if (!isZoneControlled) {
      setInternalZone(code)
    }

    onZoneSelect?.(code)
  }

  function updateCylinder(id: number | null) {
    if (!isCylinderControlled) {
      setInternalCylinder(id)
    }

    onCylinderSelect?.(id)
  }

  function handleZoneSelect(code: string) {
    const nextZone = activeZone === code ? null : code

    updateZone(nextZone)

    // 切换分区时清除油缸选择
    updateCylinder(null)
  }

  function handleCylinderSelect(id: number) {
    const nextId = activeCylinder === id ? null : id

    updateCylinder(nextId)

    if (nextId !== null) {
      updateZone(cylinderZoneMap.get(nextId)?.code ?? null)
    }
  }

  function clearSelection() {
    updateZone(null)
    updateCylinder(null)
  }

  return (
    <svg
      viewBox={[-extent, -extent, extent * 2, extent * 2].join(" ")}
      preserveAspectRatio="xMidYMid meet"
      className={["block h-auto w-full select-none", className]
        .filter(Boolean)
        .join(" ")}
      xmlns="http://www.w3.org/2000/svg"
      role="group"
      aria-label="盾构机推进系统"
    >
      {/* 第一层：点击空白区域清除选择 */}
      <rect
        x={-extent}
        y={-extent}
        width={extent * 2}
        height={extent * 2}
        fill="transparent"
        onClick={clearSelection}
      />

      {/* 第二层：盾体 */}
      <g pointerEvents="none">
        <ShieldBody cx={cx} cy={cy} radius={layout.bodyRadius} />
      </g>

      {/* 第三层：分区圆弧 */}
      {showZoneArcs &&
        zones.map((zone) => (
          <ThrustZoneArc
            key={zone.code}
            cx={cx}
            cy={cy}
            radius={zoneArcRadius}
            zone={zone}
            selected={activeZone === zone.code}
            dimmed={activeZone !== null && activeZone !== zone.code}
            onClick={handleZoneSelect}
          />
        ))}

      {/* 第四层：推进油缸 */}
      {layout.cylinders.map((cylinder) => {
        const zone = cylinderZoneMap.get(cylinder.id)

        return (
          <ThrustCylinder
            key={cylinder.id}
            cx={cx}
            cy={cy}
            layout={cylinder}
            defaultRadius={layout.cylinderRadius}
            distributionRadius={layout.distributionRadius}
            data={data?.cylinders?.[cylinder.id]}
            zoneCode={zone?.code}
            zoneColor={zone?.color}
            hasStrokeSensor={cylinder.hasStrokeSensor}
            selected={activeCylinder === cylinder.id}
            dimmed={activeZone !== null && activeZone !== zone?.code}
            onClick={handleCylinderSelect}
          />
        )
      })}

      {/* 第五层：分区参数 */}
      {showZoneValues &&
        zones.map((zone) => (
          <ThrustZoneValues
            key={zone.code}
            cx={cx}
            cy={cy}
            radius={zoneValuesRadius}
            zone={zone}
            data={data?.zones?.[zone.code]}
            selected={activeZone === zone.code}
            dimmed={activeZone !== null && activeZone !== zone.code}
            onClick={handleZoneSelect}
          />
        ))}

      {/* 第六层：中心汇总参数 */}
      {showSummary && (
        <g pointerEvents="none">
          <circle
            cx={cx}
            cy={cy}
            r={60}
            strokeWidth={1}
            className="fill-background stroke-border"
          />

          <ParameterValue
            x={cx}
            y={cy - 35}
            label="总推力"
            value={data?.totalThrust}
            digits={0}
            unit="kN"
            valueFontSize={23}
          />

          <ParameterValue
            x={cx}
            y={cy + 27}
            label="速度"
            value={data?.averageSpeed}
            digits={1}
            unit="mm/min"
            layout="horizontal"
            valueFontSize={11}
            unitFontSize={8}
            labelFontSize={9}
          />

          <ParameterValue
            x={cx}
            y={cy + 44}
            label="贯入度"
            value={data?.penetration}
            digits={1}
            unit="mm/r"
            layout="horizontal"
            valueFontSize={11}
            unitFontSize={8}
            labelFontSize={9}
          />
        </g>
      )}

      {/* 第七层：刀盘旋转指示器 */}
      {showRotationIndicator && (
        <RotationIndicator
          cx={cx}
          cy={cy}
          radius={zoneArcRadius + 6}
          rpm={data?.cutterheadRpm ?? 0}
          color="#22c55e"
          arrowWidth={14}
          arrowHeight={12}
          initialAngleDeg={0}
          smoothingMs={500}
        />
      )}
    </svg>
  )
}
