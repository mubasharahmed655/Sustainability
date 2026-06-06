"use client"

import { cn } from "@/lib/utils"
import { AlertTriangle, ArrowRight } from "lucide-react"

interface AttentionBannerProps {
  type: "warning" | "info" | "urgent"
  title: string
  items?: string[]
  actionLabel?: string
  onAction?: () => void
}

export function AttentionBanner({
  type,
  title,
  items = [],
  actionLabel = "Review Now",
  onAction,
}: AttentionBannerProps) {
  const typeClasses = {
    warning: "bg-returned/10 border-l-returned",
    info: "bg-navy/10 border-l-navy",
    urgent: "bg-destructive/10 border-l-destructive",
  }

  const iconColors = {
    warning: "text-returned",
    info: "text-navy",
    urgent: "text-destructive",
  }

  return (
    <div
      className={cn(
        "rounded-lg border border-border border-l-4 p-4",
        typeClasses[type]
      )}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className={cn("h-5 w-5 shrink-0 mt-0.5", iconColors[type])} />
        <div className="flex-1">
          <p className="font-medium text-foreground">{title}</p>
          {items.length > 0 && (
            <ul className="mt-2 space-y-1">
              {items.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        {onAction && (
          <button
            onClick={onAction}
            className="flex items-center gap-1 rounded-lg bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:bg-accent transition-colors"
          >
            {actionLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
