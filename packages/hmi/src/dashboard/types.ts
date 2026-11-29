export type HmiWidgetType =
  | "thrust-system"
  | "cutterhead"
  | "articulation"
  | "chamber-pressure"
  | "screw-conveyor"
  | "grouting"


export interface HmiWidgetLayout {
  i: string
  x: number
  y: number
  w: number
  h: number

  minW?: number
  minH?: number

  static?: boolean
}

export interface HmiWidgetConfig {
  id: string
  type: HmiWidgetType
  title?: string
  visible: boolean
  layout: HmiWidgetLayout
}

import type { ReactNode } from "react"
import type { LayoutItem } from "react-grid-layout"
import type { HmiWidgetSize } from "./widget-sizes"

export interface HmiWidget {
  id: string
  title: string

  layout: Omit<LayoutItem, "i">

  supportedSizes?: readonly HmiWidgetSize[]

  content: ReactNode
}


export interface HmiDashboardProps {
  floatingToolbar?: boolean
  widgets: HmiWidget[]

  // 不同页面、盾构机可以保存不同布局
  storageKey?: string

  // 是否允许编辑
  editable?: boolean
}
