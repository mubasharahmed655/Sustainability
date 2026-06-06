"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface KPICardProps {
  label: string
  value: number | string
  subNote?: string
  accentColor?: "teal" | "pending" | "returned" | "published" | "navy" | "none"
  trend?: {
    direction: "up" | "down" | "flat"
    value: string
  }
}

export function KPICard({ label, value, subNote, accentColor = "none", trend }: KPICardProps) {
  const accentClasses = {
    teal: "border-t-[3px] border-t-primary", // mapped to primary indigo
    pending: "border-t-[3px] border-t-pending", // amber
    returned: "border-t-[3px] border-t-returned", // red
    published: "border-t-[3px] border-t-published", // emerald
    navy: "border-t-[3px] border-t-navy", // dark slate
    none: "",
  }

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-5 transition-all hover:bg-muted/10 shadow-sm flex flex-col justify-between h-full",
        accentClasses[accentColor]
      )}
    >
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="mt-2.5 text-2xl font-bold tracking-tight text-foreground leading-none">
          {value}
        </p>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        {subNote && (
          <p className="text-[10px] font-medium text-muted-foreground">{subNote}</p>
        )}
        
        {trend && (
          <div
            className={cn(
              "flex items-center gap-0.5 text-[10px] font-bold",
              trend.direction === "up" && "text-published",
              trend.direction === "down" && "text-returned",
              trend.direction === "flat" && "text-muted-foreground"
            )}
          >
            {trend.direction === "up" && <TrendingUp className="h-3 w-3" />}
            {trend.direction === "down" && <TrendingDown className="h-3 w-3" />}
            {trend.direction === "flat" && <Minus className="h-3 w-3" />}
            <span>{trend.value}</span>
          </div>
        )}
      </div>
    </div>
  )
}
