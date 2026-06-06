"use client"

import { cn } from "@/lib/utils"
import { Check, Circle, RotateCcw, X, Globe } from "lucide-react"

interface PipelineStep {
  id: string
  label: string
  status: "done" | "current" | "future" | "returned" | "rejected" | "live" | "na"
}

interface ActionPipelineProps {
  actions: {
    id: string
    title: string
    steps: PipelineStep[]
  }[]
}

const stepIcons = {
  done: <Check className="h-3 w-3 text-white" />,
  current: <Circle className="h-2 w-2 fill-current text-white animate-ping" />,
  future: null,
  returned: <RotateCcw className="h-3 w-3 text-white" />,
  rejected: <X className="h-3 w-3 text-white" />,
  live: <Globe className="h-3 w-3 text-white" />,
  na: null,
}

const stepColors = {
  done: "bg-primary text-white", // indigo
  current: "bg-pending text-white animate-pulse", // amber
  future: "bg-muted border-2 border-border text-muted-foreground",
  returned: "bg-returned text-white", // red
  rejected: "bg-returned text-white", // red
  live: "bg-published text-white", // emerald
  na: "bg-transparent border border-dashed border-border",
}

export function ActionPipeline({ actions }: ActionPipelineProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
        <h3 className="text-sm font-semibold text-foreground">
          Action Submission Pipeline · {actions.length} active process{actions.length !== 1 ? 'es' : ''}
        </h3>
      </div>

      {/* Header row */}
      <div className="grid grid-cols-[180px_repeat(6,1fr)] gap-2 mb-3 px-2">
        <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
          Action Process
        </div>
        {["Submit", "HoD Review", "Finance", "SSPO Verify", "Post-Action", "Live Site"].map((label) => (
          <div
            key={label}
            className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground text-center"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Action rows */}
      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
        {actions.map((action) => (
          <div
            key={action.id}
            className="grid grid-cols-[180px_repeat(6,1fr)] gap-2 items-center rounded-lg px-2 py-2 hover:bg-muted/10 border border-transparent hover:border-border transition-colors cursor-pointer"
          >
            <span className="text-xs font-semibold text-foreground truncate" title={action.title}>
              {action.title}
            </span>
            {action.steps.map((step, i) => (
              <div key={step.id} className="flex justify-center relative">
                {/* Horizontal link line between steps */}
                {i > 0 && step.status !== "na" && action.steps[i - 1].status !== "na" && (
                  <div 
                    className={cn(
                      "absolute right-full top-1/2 -translate-y-1/2 w-full h-0.5 -mr-1",
                      action.steps[i - 1].status === "done" || action.steps[i - 1].status === "live"
                        ? "bg-primary/30" 
                        : "bg-border"
                    )}
                  />
                )}
                <div
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-xs transition-all",
                    stepColors[step.status]
                  )}
                  title={step.label}
                >
                  {stepIcons[step.status]}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
