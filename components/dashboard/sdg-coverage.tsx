"use client"

import { cn } from "@/lib/utils"

interface SDGCoverageProps {
  covered: number[]
  total?: number
  variant?: "bubbles" | "list"
}

const sdgNames = [
  "No Poverty",
  "Zero Hunger",
  "Good Health",
  "Quality Education",
  "Gender Equality",
  "Clean Water",
  "Clean Energy",
  "Decent Work",
  "Industry & Innovation",
  "Reduced Inequalities",
  "Sustainable Cities",
  "Responsible Consumption",
  "Climate Action",
  "Life Below Water",
  "Life on Land",
  "Peace & Justice",
  "Partnerships",
]

export function SDGCoverage({ covered, total = 17, variant = "bubbles" }: SDGCoverageProps) {
  const coveredSet = new Set(covered)

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">My SDG Coverage</h3>

      {variant === "bubbles" ? (
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: total }, (_, i) => {
            const sdgNum = i + 1
            const isCovered = coveredSet.has(sdgNum)
            return (
              <div
                key={sdgNum}
                className="flex flex-col items-center gap-1 group cursor-pointer"
                title={`SDG ${sdgNum}: ${sdgNames[i]}`}
              >
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold transition-all",
                    isCovered
                      ? "bg-teal text-white group-hover:scale-110"
                      : "border-2 border-border text-muted-foreground group-hover:border-muted-foreground"
                  )}
                >
                  {sdgNum}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {Array.from({ length: total }, (_, i) => {
            const sdgNum = i + 1
            const isCovered = coveredSet.has(sdgNum)
            return (
              <div
                key={sdgNum}
                className="flex items-center gap-3 text-sm"
              >
                <div
                  className={cn(
                    "h-2 w-2 rounded-full",
                    isCovered ? "bg-teal" : "bg-border"
                  )}
                />
                <span className={cn(isCovered ? "text-foreground" : "text-muted-foreground")}>
                  SDG {sdgNum}
                </span>
                <span className="text-xs text-muted-foreground truncate">
                  {sdgNames[i]}
                </span>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <span className="text-xs text-muted-foreground">
          Coverage: {covered.length} of {total} SDGs
        </span>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-teal" />
          <span className="text-[10px] text-muted-foreground">Covered</span>
          <div className="h-2 w-2 rounded-full border border-border ml-2" />
          <span className="text-[10px] text-muted-foreground">Not yet</span>
        </div>
      </div>
    </div>
  )
}
