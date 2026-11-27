import { Droplets } from "lucide-react"
import { ParameterMatrixPanel } from "../parameter-panel"

// 单个注浆通道参数
export interface GroutingChannel {
  flow?: number | null
  pressure?: number | null
  total?: number | null
}

// 二次注浆系统参数
export interface SecondaryGroutingPanelProps {
  a?: GroutingChannel
  b?: GroutingChannel
  a2?: GroutingChannel
  b2?: GroutingChannel
}

export function SecondaryGroutingPanel({
  a,
  b,
  a2,
  b2,
}: SecondaryGroutingPanelProps) {
  return (
    <ParameterMatrixPanel
      title="二次注浆"
      subtitle="SECONDARY GROUTING"
      icon={<Droplets />}
      columns={[
        { key: "a", label: "A液" },
        { key: "b", label: "B液" },
        { key: "a2", label: "2#A液" },
        { key: "b2", label: "2#B液" },
      ]}
      rows={[
        {
          key: "flow",
          label: "流量",
          unit: "L/min",
          digits: 2,
          values: {
            a: a?.flow,
            b: b?.flow,
            a2: a2?.flow,
            b2: b2?.flow,
          },
        },
        {
          key: "pressure",
          label: "压力",
          unit: "MPa",
          digits: 2,
          values: {
            a: a?.pressure,
            b: b?.pressure,
            a2: a2?.pressure,
            b2: b2?.pressure,
          },
        },
        {
          key: "total",
          label: "累计",
          unit: "L",
          digits: 2,
          values: {
            a: a?.total,
            b: b?.total,
            a2: a2?.total,
            b2: b2?.total,
          },
        },
      ]}
    />
  )
}
