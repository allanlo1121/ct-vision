import { notoSans } from "@/components/fonts"

import "@workspace/ui/globals.css"

import { cn } from "@workspace/ui/lib/utils"
import { Toaster } from "@workspace/ui/components/toast"


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        notoSans.variable,
        "font-sans",
        // geist.variable
      )}
    >
      <body>{children}
         <Toaster />
      </body>
    </html>
  )
}
