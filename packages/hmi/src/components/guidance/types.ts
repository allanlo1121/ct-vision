export interface GuidancePoint {
  horizontal?: number | null
  vertical?: number | null
}

export interface GuidancePanelBaseProps {
  frontPoint?: GuidancePoint
  middlePoint?: GuidancePoint
  rearPoint?: GuidancePoint
}

export interface ShieldAngle {
  pitch?: number | null
  roll?: number | null
}