"use client"

import { useMemo, useState } from "react"
import { LayoutDashboard, PanelLeft, Construction } from "lucide-react"

import { HmiDashboard } from "@workspace/hmi/dashboard"

import { useParams } from "next/navigation"
import { SimulatorOverview } from "./simulator-overview"

import {
  SIMULATOR_TBM_CONFIGS,
  getSimulatorTbmConfig,
} from "@/lib/monitor/tbm/simulator-config"

import { createSimulatorWidgets } from "./create-simulator-widgets"
import { useMonitorTelemetry } from "@/features/monitor/hooks/use-monitor-telemetry"

const simulatorTabs = [
  "主界面",
  "导向",
  "注浆",
  "泡沫",
  "盾尾密封",
  "辅助",
  "累计量",
  "报警",
] as const
type SimulatorTab = (typeof simulatorTabs)[number]
const tabWidgets: Partial<Record<SimulatorTab, string[]>> = {
  导向: ["guidance", "guidance-deviation", "shield-attitude"],
  注浆: ["synchronous-grouting", "secondary-grouting"],
  辅助: ["articulation", "chamber-pressure"],
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<SimulatorTab>("主界面")
  const { tbmCode } = useParams<{ tbmCode: string }>()
  const [demo, setDemo] = useState(false)
  const config = useMemo(() => {
    const preset = getSimulatorTbmConfig(tbmCode) ?? SIMULATOR_TBM_CONFIGS[0]!
    return { ...preset, tbmCode, tbmName: tbmCode }
  }, [tbmCode])
  const { realtime, status, error } = useMonitorTelemetry(config, demo)

  // 根据配置初始化 Widgets
  const widgets = useMemo(
    () => (config ? createSimulatorWidgets(config, realtime) : []),
    [config, realtime]
  )

  if (!config) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        未找到盾构机配置
      </div>
    )
  }

  return (
    <main className="flex min-h-dvh min-w-0 gap-2 bg-muted/30 p-2 text-foreground lg:h-dvh lg:min-h-0 lg:overflow-hidden">
      <aside
        id="simulator-menu"
        aria-label="工作台菜单"
        className={`flex shrink-0 flex-col gap-3 rounded-xl border border-border bg-card py-3 transition-[width] duration-200 motion-reduce:transition-none ${menuOpen ? "w-52 px-3" : "w-14 items-center"}`}
      >
        <div
          className={`flex items-center ${menuOpen ? "justify-between" : "justify-center"}`}
        >
          {menuOpen && <span className="text-sm font-bold">监控控制台</span>}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="simulator-menu-content"
            aria-label={menuOpen ? "收起菜单" : "展开菜单"}
            title={menuOpen ? "收起菜单" : "展开菜单"}
            className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
          >
            <PanelLeft className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div
          id="simulator-menu-content"
          className={menuOpen ? "border-t border-border pt-3" : ""}
        >
          {menuOpen && (
            <p className="mb-2 px-2 text-xs font-medium text-muted-foreground">
              工作空间
            </p>
          )}
          <div
            title="运行监控"
            aria-label="当前模块：运行监控"
            className={`flex items-center gap-3 rounded-lg bg-primary/10 text-primary ${menuOpen ? "px-3 py-3" : "size-10 justify-center"}`}
          >
            <LayoutDashboard className="size-5 shrink-0" />
            {menuOpen && (
              <span className="text-sm font-semibold whitespace-nowrap">
                运行监控
              </span>
            )}
          </div>
          {menuOpen && (
            <p className="mt-4 px-2 text-xs leading-6 text-muted-foreground">
              {config.tbmName}
              <br />
              {config.tbmCode}
            </p>
          )}
        </div>
        <div
          className={`mt-auto text-[10px] tracking-widest text-muted-foreground ${menuOpen ? "px-2" : "[writing-mode:vertical-rl]"}`}
        >
          TBM MONITOR
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {/* 顶部工具栏 */}
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3">
          <div>
            <h1 className="text-base font-bold">盾构机运行监控</h1>
            <p className="text-xs text-muted-foreground">
              {tbmCode} · {status}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={demo}
            onClick={() => setDemo((value) => !value)}
            className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-muted"
          >
            {demo ? "切换 MQTT 实时数据" : "预览模拟数据"}
          </button>
          {error && (
            <p role="alert" className="w-full text-xs text-destructive">
              {error}
            </p>
          )}
        </header>

        {/* HMI 工作区 */}
        <section
          aria-label="盾构机系统监控工作区"
          className="flex min-h-[640px] min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:min-h-0"
        >
          <SimulatorOverview
            key={config.tbmCode}
            data={realtime?.operation}
            demo={demo}
          />
          <nav
            aria-label="系统页面"
            className="flex shrink-0 gap-1 overflow-x-auto border-b border-border bg-muted/20 px-2 pt-2"
          >
            {simulatorTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                aria-current={activeTab === tab ? "page" : undefined}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-t-lg border-b-2 px-4 py-2.5 text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary ${activeTab === tab ? "border-primary bg-card text-primary" : "border-transparent text-foreground/80 hover:bg-muted hover:text-foreground"}`}
              >
                {tab}
              </button>
            ))}
          </nav>
          <div className="min-h-0 flex-1 overflow-auto p-2 sm:p-3">
            {activeTab === "主界面" ? (
              <HmiDashboard
                floatingToolbar
                key={config.tbmCode}
                widgets={widgets}
                storageKey={`hmi-monitor-${config.tbmCode}-v1`}
              />
            ) : tabWidgets[activeTab] ? (
              <div className="grid min-h-full auto-rows-[minmax(280px,1fr)] grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
                {widgets
                  .filter((widget) =>
                    tabWidgets[activeTab]?.includes(widget.id)
                  )
                  .map((widget) => (
                    <section
                      key={widget.id}
                      aria-label={widget.title}
                      className="min-h-0 min-w-0"
                    >
                      {widget.content}
                    </section>
                  ))}
                {!widgets.some((widget) =>
                  tabWidgets[activeTab]?.includes(widget.id)
                ) && (
                  <p className="p-6 text-sm text-muted-foreground">
                    当前设备未配置此系统组件
                  </p>
                )}
              </div>
            ) : (
              <div className="flex h-full min-h-60 flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="rounded-2xl bg-muted p-4">
                  <Construction className="size-7 text-muted-foreground" />
                </div>
                <h3 className="text-base font-semibold">{activeTab}</h3>
                <p className="text-sm text-muted-foreground">
                  此页面尚未配置，后续接入{activeTab}系统内容。
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
