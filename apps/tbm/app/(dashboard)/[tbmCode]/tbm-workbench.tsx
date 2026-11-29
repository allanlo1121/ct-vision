"use client"

import { useState } from "react"
import { Card, CardContent } from "@workspace/ui/components/card"

type Tab = "overview" | "monitor" | "alarms" | "analysis"
export type TbmSnapshot = {
  tbmCode: string
  task: string
  currentRing: number
  dailyRings: number
  parameters: { label: string; value: number; unit: string }[]
  isDemo: boolean
}

// Replace at the data boundary; never treat these values as live telemetry.
export const demoSnapshot: TbmSnapshot = {
  tbmCode: "CREC988",
  task: "深大城际左线",
  currentRing: 1828,
  dailyRings: 12,
  parameters: [
    { label: "总推力", value: 24500, unit: "kN" },
    { label: "刀盘转速", value: 2.3, unit: "rpm" },
    { label: "推进速度", value: 38, unit: "mm/min" },
  ],
  isDemo: true,
}

const tabs: { key: Tab; label: string; path: string }[] = [
  {
    key: "overview",
    label: "概况",
    path: "M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9",
  },
  {
    key: "monitor",
    label: "监控",
    path: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 13h5l3-6 4 10 3-4h3",
  },
  {
    key: "alarms",
    label: "报警",
    path: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4",
  },
  {
    key: "analysis",
    label: "分析",
    path: "M4 21V11h3v10ZM11 21V3h3v18ZM18 21V7h3v14Z",
  },
]

export function TbmWorkbench({ data = demoSnapshot }: { data?: TbmSnapshot }) {
  const [active, setActive] = useState<Tab>("overview")
  const navigation = (desktop = false) => (
    <nav
      aria-label={desktop ? "工作台导航" : "底部导航"}
      className={
        desktop
          ? "hidden gap-2 md:flex"
          : "grid grid-cols-4 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
      }
    >
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          aria-pressed={active === tab.key}
          onClick={() => setActive(tab.key)}
          className={`flex min-h-16 items-center justify-center gap-2 rounded-lg px-4 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-ring ${desktop ? "flex-row" : "flex-col gap-1"} ${active === tab.key ? "bg-muted font-semibold text-foreground" : "text-muted-foreground hover:bg-muted"}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={tab.path} />
          </svg>
          {tab.label}
        </button>
      ))}
    </nav>
  )
  return (
    <div className="min-h-dvh bg-muted/30 text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-5 pb-28 md:px-8 md:py-10">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-xs text-muted-foreground">TBM 单机工作台</p>
            <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
              {data.tbmCode}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              当前施工任务：{data.task}
            </p>
          </div>
          {navigation(true)}
        </header>
        {data.isDemo && (
          <p className="mb-4 rounded-lg border border-dashed px-3 py-2 text-xs text-muted-foreground">
            示例数据 · 尚未接入实时设备数据
          </p>
        )}
        {active === "overview" ? (
          <section aria-label="设备概况" className="space-y-4">
            <div className="grid grid-cols-2 gap-3 md:gap-5">
              {[
                { label: "当前环号", value: data.currentRing, unit: "" },
                { label: "当日完成", value: data.dailyRings, unit: "环" },
              ].map((stat) => (
                <Card
                  key={stat.label}
                  className="border-0 bg-muted/70 shadow-none"
                >
                  <CardContent className="p-4 md:p-6">
                    <p className="text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-3xl font-semibold tabular-nums md:text-4xl">
                      {stat.value}
                      <span className="ml-1 text-xl">{stat.unit}</span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="shadow-none">
              <CardContent className="p-4 md:p-6">
                <h2 className="mb-3 text-sm font-semibold md:text-base">
                  关键参数
                </h2>
                <dl className="divide-y divide-border/50">
                  {data.parameters.map((parameter) => (
                    <div
                      key={parameter.label}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <dt className="text-muted-foreground">
                        {parameter.label}
                      </dt>
                      <dd className="font-medium tabular-nums">
                        {parameter.value.toLocaleString("en-US")}{" "}
                        <span className="font-normal">{parameter.unit}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </section>
        ) : (
          <Card className="shadow-none">
            <CardContent className="py-12 text-center">
              <h2 className="font-semibold">
                {tabs.find((tab) => tab.key === active)?.label}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                该模块尚未接入数据
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                当前设备：{data.tbmCode}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
      <div className="fixed inset-x-0 bottom-0 z-20 md:hidden">
        {navigation()}
      </div>
    </div>
  )
}
