import type { ReactNode } from "react"

export interface ParameterPanelShellProps {
  title?: string
  subtitle?: string
  icon?: ReactNode
  children: ReactNode

  className?: string
  headerClassName?: string

  hideHeader?: boolean
}

export function ParameterPanelShell({
  title,
  subtitle,
  icon,
  children,
  className,
  headerClassName,
  hideHeader = false,
}: ParameterPanelShellProps) {
  const showHeader = !hideHeader && Boolean(title || subtitle || icon)

  return (
    <section
      className={[
        "@container",
        "flex h-full min-h-0 w-full min-w-0 flex-col",
        "overflow-hidden rounded-lg border border-border",
        "bg-card text-card-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* 顶部标题栏 */}
      {showHeader && (
        <header
          className={[
            "flex shrink-0 items-center gap-2",
            "border-b border-border px-3 py-2",
            headerClassName ?? "bg-muted/40",
          ].join(" ")}
        >
          {icon && (
            <span className="flex shrink-0 items-center text-primary [&>svg]:size-5">
              {icon}
            </span>
          )}

          {title && (
            <h3 className="text-base font-semibold whitespace-nowrap">
              {title}
            </h3>
          )}

          {subtitle && (
            <span className="ml-auto hidden text-xs tracking-wider whitespace-nowrap text-muted-foreground @min-[300px]:block">
              {subtitle}
            </span>
          )}
        </header>
      )}

      {/* 内容区域 */}
      <div className="min-h-0 min-w-0 flex-1 overflow-auto">{children}</div>
    </section>
  )
}
