"use client"

import { useEffect, useRef } from "react"

export type RotationIndicatorProps = {
  cx?: number
  cy?: number
  radius: number

  rpm?: number | null
  running?: boolean

  color?: string

  arrowWidth?: number
  arrowHeight?: number

  // 初始角度，0 为正上方
  initialAngleDeg?: number

  // 转速平滑过渡时间（时间常数，单位 ms）
  smoothingMs?: number
}

export function RotationIndicator({
  cx = 0,
  cy = 0,
  radius,

  rpm = 0,
  running = true,

  color = "#22c55e",

  arrowWidth = 14,
  arrowHeight = 12,

  initialAngleDeg = 0,
  smoothingMs = 500,
}: RotationIndicatorProps) {
  const rotorRef = useRef<SVGGElement>(null)

  // 当前旋转角度
  const angleRef = useRef(initialAngleDeg)

  // 当前动画转速
  const currentRpmRef = useRef(0)

  // 目标转速
  const targetRpmRef = useRef(0)

  // 上一帧时间
  const lastTimeRef = useRef<number | null>(null)

  // 平滑过渡时间
  const smoothingMsRef = useRef(smoothingMs)

  const speed = typeof rpm === "number" && Number.isFinite(rpm) ? rpm : 0

  const targetRpm = running ? speed : 0

  /**
   * 实时数据变化时，仅更新目标转速。
   * 不重新创建动画，不重置旋转角度。
   */
  useEffect(() => {
    targetRpmRef.current = targetRpm

    // 停止时立即冻结在当前位置
    if (targetRpm === 0) {
      currentRpmRef.current = 0
    }
  }, [targetRpm])

  useEffect(() => {
    smoothingMsRef.current = smoothingMs
  }, [smoothingMs])

  /**
   * 动画循环
   *
   * 组件挂载时启动，卸载时销毁。
   */
  useEffect(() => {
    let frameId: number

    lastTimeRef.current = null

    function animate(timestamp: number) {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp
      }

      // 限制时间差，避免浏览器切换标签页后角度突变
      const deltaMs = Math.min(
        Math.max(timestamp - lastTimeRef.current, 0),
        100
      )

      lastTimeRef.current = timestamp

      const target = targetRpmRef.current
      const current = currentRpmRef.current

      if (target === 0) {
        // 原地停止，不重置 angle
        currentRpmRef.current = 0
      } else {
        const smoothing = smoothingMsRef.current

        // 指数平滑，与浏览器帧率无关
        const alpha =
          Number.isFinite(smoothing) && smoothing > 0
            ? 1 - Math.exp(-deltaMs / smoothing)
            : 1

        let nextRpm = current + (target - current) * alpha

        // 消除极小的浮点误差
        if (Math.abs(nextRpm - target) < 0.0001) {
          nextRpm = target
        }

        currentRpmRef.current = nextRpm
      }

      /**
       * rpm 转换为每毫秒旋转角度：
       *
       * 1 rpm = 360° / 60000ms
       *       = 0.006°/ms
       */
      const deltaAngle = currentRpmRef.current * 0.006 * deltaMs

      angleRef.current = (((angleRef.current + deltaAngle) % 360) + 360) % 360

      // 直接更新 SVG，不触发 React render
      rotorRef.current?.setAttribute("transform", `rotate(${angleRef.current})`)

      frameId = requestAnimationFrame(animate)
    }

    frameId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frameId)
      lastTimeRef.current = null
    }
  }, [])

  return (
    <g transform={`translate(${cx}, ${cy})`} pointerEvents="none">
      <g ref={rotorRef} transform={`rotate(${initialAngleDeg})`}>
        <polygon
          points={[
            `0,${-radius}`,
            `${-arrowWidth / 2},${-radius - arrowHeight}`,
            `${arrowWidth / 2},${-radius - arrowHeight}`,
          ].join(" ")}
          fill={color}
        />
      </g>
    </g>
  )
}
