import Link from "next/link"
import { ArrowUpRight, LayoutGrid } from "lucide-react"

interface ExampleProps {
  title: string
  category: string
  description: string
  tbmCode: string
  items: { title: string; href: string }[]
}

export function MenuPageExample({
  title,
  category,
  description,
  tbmCode,
  items,
}: ExampleProps) {
  return (
    <main className="min-w-0 space-y-6 bg-muted/20 p-4 md:p-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground">
            {tbmCode} / {category}
          </p>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
        <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
          外观示例 · 演示数据
        </span>
      </header>
      <section aria-label="示例概览" className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "示例记录", value: "24", detail: "仅用于展示页面布局" },
          { label: "待处理事项", value: "03", detail: "演示工作项" },
          {
            label: "数据接入",
            value: "待配置",
            detail: "后续接入实际业务数据",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border bg-card p-5 shadow-sm"
          >
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="my-3 text-3xl font-semibold tabular-nums">
              {item.value}
            </p>
            <p className="text-xs text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </section>
      <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b px-5 py-4">
          <LayoutGrid className="size-4 text-primary" />
          <h2 className="text-sm font-semibold">
            {items.length > 1 ? "功能导航" : "相关功能"}
          </h2>
        </div>
        <div className="grid gap-3 p-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={`/${encodeURIComponent(tbmCode)}${item.href}`}
              className="group flex items-center justify-between gap-3 rounded-lg border bg-background p-4 transition-colors hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span className="text-sm font-semibold">{item.title}</span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>
      <section className="rounded-xl border bg-card p-5 shadow-sm">
        <h2 className="text-sm font-semibold">{title}工作记录</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          以下为页面外观案例，尚未接入查询或操作。
        </p>
        <div className="mt-4 divide-y">
          {["资料准备", "业务核对", "记录归档"].map((step, index) => (
            <div key={step} className="flex items-center gap-4 py-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted font-mono text-xs">
                0{index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">
                  {title} · {step}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  示例工作项，后续按业务需求完善
                </p>
              </div>
              <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                示例
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
