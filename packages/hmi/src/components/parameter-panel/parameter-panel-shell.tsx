import type { ReactNode } from "react"

export interface ParameterPanelShellProps {
  title?: string
  subtitle?: string
  icon?: ReactNode
  children: ReactNode
  className?: string

  // 新增：是否隐藏顶部左侧标题
  hideHeaderTitle?: boolean
}

export function ParameterPanelShell({
  title,
  subtitle,
  icon,
  children,
  className,
  hideHeaderTitle = false,
}: ParameterPanelShellProps) {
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
      <header className="flex shrink-0 items-center gap-2 border-b border-border bg-muted/40 px-4 py-2">
        {!hideHeaderTitle && (
          <>
            {icon && (
              <span className="flex shrink-0 items-center text-primary [&>svg]:size-5">
                {icon}
              </span>
            )}

            {title && (
              <h3 className="whitespace-nowrap text-base font-semibold">
                {title}
              </h3>
            )}
          </>
        )}

        {subtitle && (
          <span className="ml-auto whitespace-nowrap text-xs tracking-wider text-muted-foreground">
            {subtitle}
          </span>
        )}
      </header>

      <div className="min-h-0 min-w-0 flex-1 overflow-auto">
        {children}
      </div>
    </section>
  )
}