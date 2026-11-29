import { Compass } from "lucide-react"

import {
  ParameterPanelShell,
  ParameterMatrixPanel,
} from "../parameter-panel"

import { GuidanceTarget } from "./guidance-target"

import type { GuidancePanelBaseProps } from "./types"

export interface GuidancePanelProps extends GuidancePanelBaseProps {
  hideHeader?: boolean
  // 是否配置中点测量
  showMiddlePoint?: boolean
}

export function GuidancePanel({
  hideHeader = false,
  frontPoint,
  middlePoint,
  rearPoint,
  showMiddlePoint =false,
}: GuidancePanelProps) {
  const points = [
    {
      key: "front",
      label: "前点",
      point: frontPoint,
    },

    ...(middlePoint != null
      ? [
          {
            key: "middle",
            label: "中点",
            point: middlePoint,
          },
        ]
      : []),

    {
      key: "rear",
      label: "后点",
      point: rearPoint,
    },
  ]

  return (
    <ParameterPanelShell
      hideHeader={hideHeader}
      title="导向姿态"
      subtitle="GUIDANCE"
      icon={<Compass />}
    >
      <div className="flex h-full min-h-0 min-w-0 flex-col">
        {/* 上方：导向靶盘 */}
        <div className="min-h-0 min-w-0 flex-1 p-2">
          <GuidanceTarget
            frontPoint={frontPoint}
            rearPoint={rearPoint}
            className="h-full w-full"        
          />
        </div>

        {/* 下方：导向偏差参数 */}
        <div className="h-24 shrink-0">
          <ParameterMatrixPanel
            title="偏差(mm)"
            columns={points.map(({ key, label }) => ({
              key,
              label,
            }))}
            rows={[
              {
                key: "horizontal",
                label: "水平",
                digits: 0,
                values: Object.fromEntries(
                  points.map(({ key, point }) => [
                    key,
                    point?.horizontal,
                  ])
                ),
              },
              {
                key: "vertical",
                label: "垂直",
                digits: 0,
                values: Object.fromEntries(
                  points.map(({ key, point }) => [
                    key,
                    point?.vertical,
                  ])
                ),
              },
            ]}
          />
        </div>
      </div>
    </ParameterPanelShell>
  )
}
