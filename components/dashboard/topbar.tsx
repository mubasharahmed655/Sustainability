"use client"

import { Bell, ChevronDown } from "lucide-react"
import { useState, useEffect } from "react"

interface TopbarProps {
  userName: string
  role: "representative" | "hod" | "sspo"
  department?: string
  notificationCount?: number
}

const roleLabels = {
  representative: "Representative",
  hod: "Head of Department",
  sspo: "SSPO Admin",
}

export function Topbar({ userName, role, department, notificationCount = 0 }: TopbarProps) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [today, setToday] = useState("")

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    )
  }, [])

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card px-6 shadow-sm z-10">
      <div className="flex items-center gap-4">
        <span className="text-xs font-bold uppercase tracking-wider text-foreground">
          Strategic & Sustainability Actions Platform
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">{today}</span>

        {/* Notification Bell */}
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 rounded-lg hover:bg-muted/10 border border-transparent hover:border-border transition-colors"
        >
          <Bell className="h-4 w-4 text-muted-foreground" />
          {notificationCount > 0 && (
            <span className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground shadow-sm">
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          )}
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 hover:bg-muted/10 border border-transparent hover:border-border transition-all">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold shadow-sm">
            {userName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div className="hidden sm:flex flex-col items-start text-left">
            <span className="text-xs font-bold text-foreground leading-none">{userName}</span>
            <span className="text-[9px] font-medium text-muted-foreground mt-0.5 leading-none">
              {department ? `${department} · ` : ""}{roleLabels[role]}
            </span>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </div>
    </header>
  )
}
