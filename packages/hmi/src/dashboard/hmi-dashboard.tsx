"use client"

import { useMemo, useState } from "react"
import { GripVertical } from "lucide-react"

import ReactGridLayout, { noCompactor, type Layout } from "react-grid-layout"

import { useContainerSize } from "../hooks/use-container-size"
import { useHmiLayout } from "../hooks/use-hmi-layout"

import { HmiDashboardToolbar } from "./hmi-dashboard-toolbar"
import { HmiGridBackground } from "./hmi-grid-background"

import { HMI_GRID_CONFIG } from "./grid-config"
import { HMI_WIDGET_SIZES, type HmiWidgetSize } from "./widget-sizes"

import type { HmiDashboardProps } from "./types"

export function HmiDashboard({
  floatingToolbar = false,
  widgets,
  storageKey = "hmi-layout-v3",
  editable = true,
}: HmiDashboardProps) {
  const {
    cols,
    rows,
    margin,
    containerPadding,
    mobileBreakpoint,
  } = HMI_GRID_CONFIG

  const [editing, setEditing] = useState(false)
  const [layoutError, setLayoutError] = useState<string | null>(null)

  // --------------------------------------------------
  // 1. 获取工作区实际尺寸
  // --------------------------------------------------

  const {
    width: availableWidth,
    height: availableHeight,
    containerRef,
    mounted,
  } = useContainerSize()

  // --------------------------------------------------
  // 2. 根据高度计算网格尺寸
  // --------------------------------------------------

  const rowHeight =
    (availableHeight - containerPadding[1] * 2 - (rows - 1) * margin[1]) / rows

  const columnWidth =
    (availableWidth - containerPadding[0] * 2 - (cols - 1) * margin[0]) / cols

  const gridWidth =
    columnWidth * cols + (cols - 1) * margin[0] + containerPadding[0] * 2

  const gridHeight = availableHeight

  // --------------------------------------------------
  // 3. 默认布局
  // --------------------------------------------------

  const defaultLayout = useMemo<Layout>(
    () =>
      widgets.map((widget) => ({
        ...widget.layout,
        i: widget.id,
      })),
    [widgets]
  )

  const { layout, saveLayout, resetLayout, ready } = useHmiLayout(
    storageKey,
    defaultLayout
  )

  // --------------------------------------------------
  // 4. 合并已保存布局与默认布局
  // --------------------------------------------------

  const resolvedLayout = useMemo<Layout>(() => {
    const savedMap = new Map(layout.map((item) => [item.i, item]))

    return defaultLayout.map((item) => {
      const saved = savedMap.get(item.i)

      if (!saved) return item

      const widget = widgets.find((widget) => widget.id === item.i)

      const supportedSizes = widget?.supportedSizes

      // 检查缓存布局是否符合当前网格规范
      const valid =
        Number.isInteger(saved.x) &&
        Number.isInteger(saved.y) &&
        Number.isInteger(saved.w) &&
        Number.isInteger(saved.h) &&
        saved.x >= 0 &&
        saved.y >= 0 &&
        saved.w > 0 &&
        saved.h > 0 &&
        saved.x + saved.w <= cols &&
        saved.y + saved.h <= rows &&
        (!supportedSizes?.length ||
          supportedSizes.some((size) => {
            const spec = HMI_WIDGET_SIZES[size]

            return spec.w === saved.w && spec.h === saved.h
          }))

      if (!valid) return item

      return {
        ...item,
        x: saved.x,
        y: saved.y,
        w: saved.w,
        h: saved.h,
        i: item.i,
      }
    })
  }, [layout, defaultLayout, widgets, cols, rows])

  // --------------------------------------------------
  // 5. 页面状态
  // --------------------------------------------------

  const isMobile = availableWidth < mobileBreakpoint

  const canEdit = editable && editing && !isMobile

  const gridReady = mounted && ready && rowHeight > 0 && columnWidth > 0

  // --------------------------------------------------
  // 6. 修改组件标准尺寸
  // --------------------------------------------------

  function changeWidgetSize(widgetId: string, size: HmiWidgetSize) {
    if (!canEdit) return

    const widget = widgets.find((widget) => widget.id === widgetId)

    if (!widget?.supportedSizes?.includes(size)) return

    const { w, h } = HMI_WIDGET_SIZES[size]

    if (w > cols || h > rows) return

    const current = resolvedLayout.find((item) => item.i === widgetId)

    if (!current) return

    const nextItem = {
      ...current,
      x: Math.min(current.x, cols - w),
      y: Math.min(current.y, rows - h),
      w,
      h,
    }

    // 检查是否与其他组件重叠
    const hasCollision = resolvedLayout.some(
      (item) =>
        item.i !== widgetId &&
        nextItem.x < item.x + item.w &&
        nextItem.x + nextItem.w > item.x &&
        nextItem.y < item.y + item.h &&
        nextItem.y + nextItem.h > item.y
    )

    if (hasCollision) {
      setLayoutError("空间不足，请先移动其他组件")
      return
    }

    setLayoutError(null)

    const nextLayout = resolvedLayout.map((item) =>
      item.i === widgetId ? nextItem : item
    )

    saveLayout(nextLayout)
  }

  // --------------------------------------------------
  // 7. 恢复默认布局
  // --------------------------------------------------

  function handleReset() {
    setLayoutError(null)
    resetLayout()
  }

  // --------------------------------------------------
  // 8. 渲染
  // --------------------------------------------------

  return (
    <div className={`relative flex h-full min-h-0 w-full min-w-0 flex-col ${floatingToolbar ? "" : "gap-2"}`}>
      {/* 布局编辑工具栏 */}
      {editable && mounted && !isMobile && (
        <div className={floatingToolbar ? "absolute top-2 right-2 z-30 max-w-[calc(100%-1rem)] rounded-lg bg-background/95 p-1 shadow-md backdrop-blur-sm" : "shrink-0"}>
          <HmiDashboardToolbar
            editing={editing}
            onEditingChange={(value) => {
              setEditing(value)
              setLayoutError(null)
            }}
            onReset={handleReset}
          />

          {editing && layoutError && (
            <div className="mt-1 text-right text-sm text-destructive">
              {layoutError}
            </div>
          )}
        </div>
      )}

      {/* 工作区：始终存在，统一测量宽高 */}
      <div
        ref={containerRef}
        className="relative min-h-0 min-w-0 flex-1 overflow-auto"
      >
        {mounted && ready && (
          <>
            {/* 手机端 */}
            {isMobile ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {widgets.map((widget) => (
                  <div key={widget.id} className="min-w-0">
                    {widget.content}
                  </div>
                ))}
              </div>
            ) : (
              /* 桌面端 */
              gridReady && (
                <div
                  className="relative mx-auto shrink-0"
                  style={{
                    width: gridWidth,
                    height: gridHeight,
                  }}
                >
                  {/* 编辑模式网格背景 */}
                  {canEdit && (
                    <HmiGridBackground
                      width={gridWidth}
                      cols={cols}
                      rows={rows}
                      rowHeight={rowHeight}
                      margin={margin}
                      containerPadding={containerPadding}
                    />
                  )}

                  {/* HMI 网格布局 */}
                  <ReactGridLayout
                    width={gridWidth}
                    layout={resolvedLayout}
                    autoSize={false}
                    style={{
                      height: gridHeight,
                    }}
                    gridConfig={{
                      cols,
                      maxRows: rows,
                      rowHeight,
                      margin,
                      containerPadding,
                    }}
                    dragConfig={{
                      enabled: canEdit,
                      bounded: true,
                      handle: ".hmi-widget-drag-handle",
                    }}
                    resizeConfig={{
                      enabled: false,
                    }}
                    compactor={noCompactor}
                    onLayoutChange={(nextLayout) => {
                      if (canEdit) {
                        saveLayout(nextLayout)
                      }
                    }}
                    className="hmi-grid-layout relative"
                  >
                    {widgets.map((widget) => {
                      const item = resolvedLayout.find(
                        (item) => item.i === widget.id
                      )

                      const currentSize = item ? `${item.w}x${item.h}` : ""

                      return (
                        <div
                          key={widget.id}
                          className={`relative min-h-0 min-w-0 ${
                            canEdit ? "rounded-lg ring-1 ring-primary/40" : ""
                          } `}
                        >
                          {/* 编辑工具栏 */}
                          {canEdit && (
                            <div className="absolute top-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-b-md bg-primary px-2 py-1 text-xs whitespace-nowrap text-primary-foreground shadow-sm">
                              {/* 拖拽手柄 */}
                              <div className="hmi-widget-drag-handle flex cursor-grab items-center gap-1 active:cursor-grabbing">
                                <GripVertical className="size-3.5" />

                                {widget.title}
                              </div>

                              {/* 标准尺寸选择 */}
                              {!!widget.supportedSizes?.length && (
                                <select
                                  aria-label={`${widget.title}尺寸`}
                                  value={currentSize}
                                  onChange={(event) =>
                                    changeWidgetSize(
                                      widget.id,
                                      event.target.value as HmiWidgetSize
                                    )
                                  }
                                  className="cursor-pointer rounded border border-primary-foreground/20 bg-background px-1.5 py-0.5 font-mono text-xs text-foreground outline-none"
                                >
                                  {widget.supportedSizes.map((size) => (
                                    <option key={size} value={size}>
                                      {size.replace("x", " × ")}
                                    </option>
                                  ))}
                                </select>
                              )}
                            </div>
                          )}

                          {/* 网格坐标 */}
                          {canEdit && item && (
                            <div className="pointer-events-none absolute bottom-1 left-1 z-20 rounded bg-primary px-2 py-1 font-mono text-xs text-primary-foreground">
                              x:{item.x} y:{item.y} w:{item.w} h:{item.h}
                            </div>
                          )}

                          {/* Widget 内容 */}
                          <div className="h-full min-h-0 w-full min-w-0 overflow-auto [&>*]:h-full">
                            {widget.content}
                          </div>
                        </div>
                      )
                    })}
                  </ReactGridLayout>
                </div>
              )
            )}
          </>
        )}
      </div>
    </div>
  )
}
