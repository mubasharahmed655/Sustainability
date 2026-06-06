"use client"

import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  Inbox,
  BarChart3,
  Settings,
  Users,
  LogOut,
  ChevronLeft,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface SidebarProps {
  role: "representative" | "hod" | "sspo"
  activeItem?: string
  collapsed?: boolean
  onToggle?: () => void
}

interface NavItem {
  id: string
  label: string
  icon: React.ComponentType<any>
  href: string
  badge?: number
}

const navItems: Record<"representative" | "hod" | "sspo", NavItem[]> = {
  representative: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "#" },
    { id: "actions", label: "Action Submission", icon: FileText, href: "#" },
  ],
  hod: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "#" },
    { id: "actions", label: "Action Submission", icon: FileText, href: "#" },
    { id: "queue", label: "Work Queue", icon: Inbox, href: "#", badge: 5 },
  ],
  sspo: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "#" },
    { id: "actions", label: "Action Submission", icon: FileText, href: "#" },
    { id: "queue", label: "Work Queue", icon: Inbox, href: "#", badge: 8 },
    { id: "reports", label: "Reports", icon: BarChart3, href: "#" },
    { id: "frameworks", label: "Framework Mgmt", icon: Settings, href: "#" },
    { id: "users", label: "User Management", icon: Users, href: "#" },
  ],
}

export function Sidebar({ role, activeItem = "dashboard", collapsed = false, onToggle }: SidebarProps) {
  const items = navItems[role]

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 shadow-sm z-10",
        collapsed ? "w-[72px]" : "w-[220px]"
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center border-b border-sidebar-border px-4 bg-muted/5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xs shadow-sm">
            SP
          </div>
          {!collapsed && (
            <span className="text-xs font-bold uppercase tracking-wider text-foreground">SSAP Panel</span>
          )}
        </div>
        {onToggle && (
          <button
            onClick={onToggle}
            className={cn(
              "ml-auto p-1.5 rounded-md hover:bg-accent transition-colors",
              collapsed && "rotate-180"
            )}
          >
            <ChevronLeft className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-2">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.id
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs transition-all relative",
                isActive
                  ? "bg-primary/10 text-primary border-l-[3px] border-primary font-bold shadow-sm"
                  : "text-muted-foreground hover:bg-muted/10 hover:text-foreground font-semibold"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 text-[9px] font-bold text-primary">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {collapsed && item.badge && (
                <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary/10 text-[8px] font-bold text-primary">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-sidebar-border p-2 bg-muted/5">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-muted-foreground hover:bg-muted/15 hover:text-foreground font-semibold transition-colors">
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
