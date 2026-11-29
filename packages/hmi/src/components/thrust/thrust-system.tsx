"use client"

import { useMemo, useState } from "react"

import { ParameterValue } from "./primitives/parameter-value"
import { RotationIndicator } from "./primitives/rotation-indicator"

import { ShieldBody } from "./components/shield-body"
import { ThrustCylinder } from "./components/thrust-cylinder"
import { ThrustZoneArc } from "./components/thrust-zone-arc"
import { ThrustZoneValues } from "./components/thrust-zone-values"

import { DEFAULT_THRUST_DISPLAY_OPTIONS } from "./configs/default-display-options"

import { resolveShieldLayout } from "./lib/resolve-shield-layout"
import { resolveThrustZones, createCylinderZoneMap } from "./lib/zone-layout"

import type {
  ThrustSystemConfig,
  ThrustRenderConfig,
  ThrustRealtimeData,
  ThrustDisplayOptions,
} from "./types"

export interface ThrustSystemProps {
  // TBM 设备结构配置
  config: ThrustSystemConfig

  // 实时数据
  data?: ThrustRealtimeData

  // 组件绘图配置
  renderConfig?: Partial<ThrustRenderConfig>

  // 组件显示选项
  options?: ThrustDisplayOptions

  // 外部样式
  className?: string

  // 受控选择状态
  selectedZoneCode?: string | null
  selectedCylinderId?: number | null

  // 交互事件
  onZoneSelect?: (zoneCode: string | null) => void
  onCylinderSelect?: (cylinderId: number | null) => void
}

export function ThrustSystem({
  config,
  data,

  renderConfig,
  options,
  className,

  selectedZoneCode,
  selectedCylinderId,

  onZoneSelect,
  onCylinderSelect,
}: ThrustSystemProps) {
  // --------------------------------------------------
  // 1. 初始化显示选项
  // --------------------------------------------------

  const { showZoneArcs, showZoneValues, showSummary, showRotationIndicator } = {
    ...DEFAULT_THRUST_DISPLAY_OPTIONS,
    ...options,
  }

  // --------------------------------------------------
  // 2. 根据设备配置生成绘图布局
  // --------------------------------------------------

  const layout = useMemo(
    () => resolveShieldLayout(config, renderConfig),
    [config, renderConfig]
  )

  // --------------------------------------------------
  // 3. 计算几何布局
  // --------------------------------------------------

  const { zones, cylinderZoneMap, extent } = useMemo(() => {
    const zones = resolveThrustZones(layout)

    const cylinderExtent = Math.max(
      0,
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

  // --------------------------------------------------
  // 4. 选择状态管理
  // --------------------------------------------------

  const [internalZone, setInternalZone] = useState<string | null>(null)

  const [internalCylinder, setInternalCylinder] = useState<number | null>(null)

  const isZoneControlled = selectedZoneCode !== undefined

  const isCylinderControlled = selectedCylinderId !== undefined

  const requestedZone = isZoneControlled ? selectedZoneCode : internalZone

  const requestedCylinder = isCylinderControlled
    ? selectedCylinderId
    : internalCylinder

  // 避免切换布局后仍选中不存在的分区
  const activeZone =
    requestedZone != null && zones.some((zone) => zone.code === requestedZone)
      ? requestedZone
      : null

  // 避免切换布局后仍选中不存在的油缸
  const activeCylinder =
    requestedCylinder != null &&
    layout.cylinders.some((cylinder) => cylinder.id === requestedCylinder)
      ? requestedCylinder
      : null

  // --------------------------------------------------
  // 5. 绘图坐标
  // --------------------------------------------------

  const cx = 0
  const cy = 0

  const zoneArcRadius = layout.zoneArcRadius ?? layout.bodyRadius + 14

  const zoneValuesRadius = layout.zoneValuesRadius ?? layout.bodyRadius * 0.54

  // --------------------------------------------------
  // 6. 交互事件
  // --------------------------------------------------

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

  // --------------------------------------------------
  // 7. 渲染推进系统
  // --------------------------------------------------

  return (
    <svg
      viewBox={[-extent, -extent, extent * 2, extent * 2].join(" ")}
      preserveAspectRatio="xMidYMid meet"
      className={["block h-full min-h-0 w-full min-w-0 select-none", className]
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
            className="fill-hmi-value stroke-hmi-border"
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
      {showRotationIndicator &&
        typeof data?.cutterheadRpm === "number" &&
        Number.isFinite(data.cutterheadRpm) && (
          <RotationIndicator
            cx={cx}
            cy={cy}
            radius={zoneArcRadius + 6}
            rpm={data.cutterheadRpm}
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
