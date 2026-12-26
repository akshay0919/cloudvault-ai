"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Vault } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { APP_NAME, WORKSPACE_NAME } from "@/constants/app"
import { SIDEBAR_NAVIGATION } from "@/constants/navigation"
import { ROUTES } from "@/constants/routes"
import type { NavGroup } from "@/types"
import { SidebarStorageCard } from "./sidebar-storage-card"

function isRouteActive(pathname: string, href: string) {
  return href === ROUTES.dashboard ? pathname === href : pathname.startsWith(href)
}

function SidebarNavGroup({ group }: { group: NavGroup }) {
  const pathname = usePathname()
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {group.items.map((item) => {
            const isActive = isRouteActive(pathname, item.href)
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  isActive={isActive}
                  tooltip={item.title}
                  render={<Link href={item.href} aria-current={isActive ? "page" : undefined} />}
                >
                  <item.icon />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href={ROUTES.dashboard} />}>
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Vault className="size-4" aria-hidden="true" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-semibold text-foreground">{APP_NAME}</span>
                <span className="text-xs text-muted-foreground">{WORKSPACE_NAME}</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {SIDEBAR_NAVIGATION.map((group) => (
          <SidebarNavGroup key={group.label} group={group} />
        ))}
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <SidebarStorageCard />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
