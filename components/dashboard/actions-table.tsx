"use client"

import { cn } from "@/lib/utils"
import { ArrowRight, MoreHorizontal } from "lucide-react"

type ActionStatus =
  | "Published"
  | "Pending HOD"
  | "Pending SSPO"
  | "Pending Finance"
  | "Pending Initiator"
  | "Not Verified"

interface Action {
  id: number
  title: string
  stage: "Pre-Action" | "Post-Action"
  status: ActionStatus
  date: string
}

interface ActionsTableProps {
  actions: Action[]
  title?: string
  showViewAll?: boolean
  onViewAll?: () => void
}

const stageColors = {
  "Pre-Action": "bg-primary/10 text-primary",
  "Post-Action": "bg-post-action/10 text-post-action",
}

const statusColors: Record<ActionStatus, string> = {
  Published: "text-published bg-published/10 px-2 py-0.5 rounded-full",
  "Pending HOD": "text-pending bg-pending/10 px-2 py-0.5 rounded-full",
  "Pending SSPO": "text-pending bg-pending/10 px-2 py-0.5 rounded-full",
  "Pending Finance": "text-pending bg-pending/10 px-2 py-0.5 rounded-full",
  "Pending Initiator": "text-returned bg-returned/10 px-2 py-0.5 rounded-full",
  "Not Verified": "text-returned bg-returned/10 px-2 py-0.5 rounded-full",
}

const stageBorderColors = {
  "Pre-Action": "border-l-[3px] border-l-primary",
  "Post-Action": "border-l-[3px] border-l-post-action",
}

export function ActionsTable({
  actions,
  title = "Recent Submissions",
  showViewAll = true,
  onViewAll,
}: ActionsTableProps) {
  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-5 py-4 bg-muted/5">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {showViewAll && (
          <button
            onClick={onViewAll}
            className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Table Area */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/5">
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                ID
              </th>
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Title
              </th>
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Stage
              </th>
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Status
              </th>
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Date
              </th>
              <th className="px-5 py-3 text-right text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {actions.map((action) => (
              <tr
                key={action.id}
                className={cn(
                  "transition-colors hover:bg-accent/20",
                  stageBorderColors[action.stage]
                )}
              >
                <td className="px-5 py-3 text-xs font-semibold text-muted-foreground">
                  #{action.id}
                </td>
                <td className="px-5 py-3 text-xs font-semibold text-foreground max-w-xs truncate" title={action.title}>
                  {action.title}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      "inline-flex px-2 py-0.5 text-[9px] font-bold rounded-md uppercase tracking-wider",
                      stageColors[action.stage]
                    )}
                  >
                    {action.stage}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      "inline-flex text-[9px] font-bold uppercase tracking-wider",
                      statusColors[action.status]
                    )}
                  >
                    {action.status.replace("Pending ", "")}
                  </span>
                </td>
                <td className="px-5 py-3 text-xs font-medium text-muted-foreground">
                  {action.date}
                </td>
                <td className="px-5 py-3 text-right">
                  <button className="p-1 rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="border-t border-border px-5 py-3 bg-muted/5 flex items-center justify-between">
        <p className="text-[10px] font-medium text-muted-foreground">
          Showing {actions.length} action{actions.length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  )
}
