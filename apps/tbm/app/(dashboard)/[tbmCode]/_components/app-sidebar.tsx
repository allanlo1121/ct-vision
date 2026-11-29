"use client"

import * as React from "react"

import { NavMain } from "@/components/navigation/nav-main"
import { NavUser } from "@/components/navigation/nav-user"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@workspace/ui/components/sidebar"

import { MenuNode } from "@workspace/system/menu"
import type { AuthUser } from "@workspace/auth"

// import { useAppContext } from "@/lib/runtime/appContext/useAppContext";

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  menus: MenuNode[]
  authUser: AuthUser
}

export function AppSidebar({ menus, authUser, ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader></SidebarHeader>
      <SidebarContent>
        <NavMain items={menus} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={authUser} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
