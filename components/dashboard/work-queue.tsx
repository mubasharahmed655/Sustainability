"use client"

import { cn } from "@/lib/utils"
import { Check, RotateCcw, Eye, ChevronDown } from "lucide-react"
import { useState } from "react"

export interface WorkQueueItem {
  id: number
  title: string
  stage: "Pre-Action" | "Post-Action"
  submittedBy: string
  daysAgo: number
  sdgs: string[]
  area: string
  department?: string
  frameworks?: {
    the?: string[]
    qs?: string
    saudiVision?: string
  }
}

interface WorkQueueProps {
  items: WorkQueueItem[]
  role?: "hod" | "sspo"
  onApprove?: (id: number) => void
  onReturn?: (id: number, note: string) => void
}

export function WorkQueue({ items, role = "hod", onApprove, onReturn }: WorkQueueProps) {
  const [expandedReturn, setExpandedReturn] = useState<number | null>(null)
  const [returnNote, setReturnNote] = useState("")

  const handleReturn = (id: number) => {
    if (expandedReturn === id) {
      onReturn?.(id, returnNote)
      setExpandedReturn(null)
      setReturnNote("")
    } else {
      setExpandedReturn(id)
    }
  }

  const handleApproveAll = () => {
    if (items.length === 0) return
    items.forEach(item => {
      onApprove?.(item.id)
    })
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-5 py-4 bg-muted/5">
        <h3 className="text-sm font-semibold text-foreground">
          {role === "sspo" ? "Verification Queue" : "Work Queue"} · {items.length} item{items.length !== 1 ? 's' : ''}
        </h3>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
            Sort: Oldest first
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          {items.length > 0 && (
            <button 
              onClick={handleApproveAll}
              className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/95 transition-all shadow-sm"
            >
              {role === "sspo" ? "Verify All" : "Approve All"}
            </button>
          )}
        </div>
      </div>

      {/* Queue List */}
      <div className="divide-y divide-border overflow-y-auto max-h-[400px] flex-1">
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "p-4 border-l-[3px] transition-all hover:bg-accent/30",
              item.stage === "Pre-Action" ? "border-l-primary" : "border-l-post-action"
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                      item.stage === "Pre-Action"
                        ? "bg-primary/10 text-primary"
                        : "bg-post-action/10 text-post-action"
                    )}
                  >
                    {item.stage}
                  </span>
                  <span className="text-[10px] font-bold text-muted-foreground">ID: #{item.id}</span>
                </div>
                
                <h4 className="mt-1.5 text-xs font-semibold text-foreground leading-normal line-clamp-2" title={item.title}>
                  {item.title}
                </h4>
                
                <div className="mt-2.5 flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span className="font-medium">Submitted by: {item.submittedBy}</span>
                  <span>·</span>
                  <span
                    className={cn(
                      "font-semibold",
                      item.daysAgo > 7 ? "text-returned" : "text-muted-foreground"
                    )}
                  >
                    {item.daysAgo} days ago
                    {item.daysAgo > 7 && " ⚠"}
                  </span>
                </div>

                {item.department && (
                  <div className="mt-1 text-[10px] text-muted-foreground font-medium">
                    Department: {item.department}
                  </div>
                )}

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.sdgs.map((sdg) => (
                    <span
                      key={sdg}
                      className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground bg-card"
                    >
                      {sdg}
                    </span>
                  ))}
                  <span className="inline-flex items-center rounded-md bg-accent px-1.5 py-0.5 text-[9px] font-bold text-muted-foreground">
                    {item.area}
                  </span>
                </div>

                {role === "sspo" && item.frameworks && (
                  <div className="mt-3 border-t border-border pt-2 text-[9px] text-muted-foreground space-y-0.5 leading-relaxed bg-muted/10 p-2 rounded">
                    {item.frameworks.the && (
                      <p><span className="font-semibold text-foreground">THE Impact:</span> {item.frameworks.the.join(", ")}</p>
                    )}
                    {item.frameworks.qs && <p><span className="font-semibold text-foreground">QS Sustain.:</span> {item.frameworks.qs}</p>}
                    {item.frameworks.saudiVision && (
                      <p><span className="font-semibold text-foreground">Saudi Vision 2030:</span> {item.frameworks.saudiVision}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 shrink-0">
                <button className="flex items-center justify-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-[10px] font-bold text-muted-foreground bg-card hover:bg-accent hover:text-foreground transition-all">
                  <Eye className="h-3 w-3" />
                  Details
                </button>
                
                <button
                  onClick={() => onApprove?.(item.id)}
                  className="flex items-center justify-center gap-1 rounded-lg bg-primary px-2.5 py-1.5 text-[10px] font-bold text-primary-foreground hover:bg-primary/95 transition-all shadow-sm"
                >
                  <Check className="h-3 w-3" />
                  {role === "sspo" && item.stage === "Post-Action"
                    ? "Verify & Publish"
                    : role === "sspo"
                    ? "Verify"
                    : "Approve"}
                </button>
                
                <button
                  onClick={() => handleReturn(item.id)}
                  className={cn(
                    "flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold transition-all bg-card",
                    expandedReturn === item.id
                      ? "border-returned bg-returned/5 text-returned"
                      : "border-returned text-returned hover:bg-returned/5"
                  )}
                >
                  <RotateCcw className="h-3 w-3" />
                  Return
                </button>
              </div>
            </div>

            {/* Return Comments Input */}
            {expandedReturn === item.id && (
              <div className="mt-3 flex gap-2 animate-in slide-in-from-top-2 duration-200">
                <input
                  type="text"
                  value={returnNote}
                  onChange={(e) => setReturnNote(e.target.value)}
                  placeholder="Specify feedback/evidence needed from initiator..."
                  className="flex-1 rounded-md border border-border bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                />
                <button
                  onClick={() => handleReturn(item.id)}
                  disabled={!returnNote}
                  className="rounded-md bg-returned px-3 py-1.5 text-xs font-semibold text-white hover:bg-returned/95 transition-all disabled:opacity-50"
                >
                  Send Feedback
                </button>
              </div>
            )}
          </div>
        ))}

        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center h-full">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-3 text-primary animate-pulse">
              <Check className="h-6 w-6" />
            </div>
            <p className="text-xs font-semibold text-foreground">All caught up!</p>
            <p className="text-[10px] text-muted-foreground mt-1 px-4 leading-normal">
              No actions are waiting for your review.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
