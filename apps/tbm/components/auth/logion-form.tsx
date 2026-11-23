"use client"

import { cn } from "@workspace/ui/lib/utils"
import { Logo } from "@workspace/ui/brand/logo"

import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import {
  Field,
  FieldGroup,
} from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { signIn } from "@workspace/auth/actions"

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

      console.log("登录按钮被点击")

    try {
      await signIn(email, password)

      // Update this route to redirect to an authenticated route. The user already has an active session.
      router.push("/")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (

<div
  className={cn(
    "flex w-full max-w-[400px] flex-col gap-6",
    className
  )}
  {...props}
>
  <Card className="overflow-hidden rounded-xl border-border/60 bg-card p-0 shadow-xl shadow-black/5">
    <CardContent className="p-8 md:p-10">
      <form onSubmit={handleLogin}>
        <FieldGroup className="gap-5">
          {/* 品牌区域 */}
          <div className="mb-5 flex flex-col items-center gap-4 text-center">
            <Logo className="h-10 w-auto" />

            <div className="space-y-2">
              <h1 className="text-lg font-semibold tracking-tight">
                中铁二局城通公司盾构中心
              </h1>

              <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                TBM Operation Center
              </p>
            </div>

            <div className="mt-2 h-px w-12 bg-primary/60" />
          </div>


          {/* 手机号 */}
          <Field>
            <Input
              id="email"
              type="text"
              inputMode="tel"
              autoComplete="username"
              placeholder="手机号"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 rounded-md bg-background/60 px-4"
            />
          </Field>

          {/* 密码 */}
          <Field>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="请输入密码"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 rounded-md bg-background/60 px-4"
            />
            {error && (
              <p role="alert" className="text-xs text-destructive">
                {error}
              </p>
            )}
          </Field>

          {/* 登录按钮 */}
          <Field>
            <Button
              type="submit"
              className="h-11 w-full rounded-md font-medium"
              disabled={isLoading}
            >
              {isLoading ? "登录中..." : "登录"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </CardContent>
  </Card>

  {/* 底部标识 */}
  <p className="text-center text-[10px] tracking-widest text-muted-foreground/60">
    CT-VISION · TBM MONITORING SYSTEM
  </p>
</div>

  )
}
