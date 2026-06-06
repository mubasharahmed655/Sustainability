"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { AttentionBanner } from "@/components/dashboard/attention-banner"
import { ActionPipeline } from "@/components/dashboard/action-pipeline"
import { ActionsTable } from "@/components/dashboard/actions-table"
import { SDGCoverage } from "@/components/dashboard/sdg-coverage"
import { FrameworkAlignment } from "@/components/dashboard/framework-alignment"
import { Action } from "@/app/page"
import { X, CheckCircle, Upload, FileText, Send } from "lucide-react"

interface RepresentativeDashboardProps {
  actions: Action[]
  onResubmit: (id: number, updatedFields: Partial<Action>) => void
}

export function RepresentativeDashboard({ actions, onResubmit }: RepresentativeDashboardProps) {
  const [greeting, setGreeting] = useState("Welcome")
  const [selectedActionToReview, setSelectedActionToReview] = useState<Action | null>(null)
  
  // Form fields for resubmit
  const [evidenceUploaded, setEvidenceUploaded] = useState(false)
  const [notes, setNotes] = useState("")

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting("Good morning")
    else if (hour < 17) setGreeting("Good afternoon")
    else setGreeting("Good evening")
  }, [])

  // Filter actions belonging to this representative
  const myActions = actions.filter((a) => a.submittedBy === "Moodler Test1")

  // Calculate KPIs dynamically
  const kpiTotal = myActions.length
  const kpiInProgress = myActions.filter((a) => a.status !== "Published" && a.status !== "Not Verified").length
  const kpiCompleted = myActions.filter((a) => a.stage === "Post-Action").length
  const kpiPublished = myActions.filter((a) => a.status === "Published").length

  // Filter items needing response (Returned status)
  const returnedActions = myActions.filter((a) => a.status === "Pending Initiator")

  // Format pipeline actions dynamically
  const pipelineActions = myActions
    .filter((a) => a.status !== "Published" || a.id === 13)
    .map((a) => {
      const getPipelineSteps = (action: Action) => {
        const isPost = action.stage === "Post-Action"
        return [
          { id: "submit", label: "Submit", status: "done" as const },
          {
            id: "hod",
            label: "HoD",
            status:
              action.status === "Pending HOD"
                ? ("current" as const)
                : action.status === "Pending Initiator" && !action.frameworks
                ? ("returned" as const)
                : ["Pending SSPO", "Published"].includes(action.status)
                ? ("done" as const)
                : ("future" as const),
          },
          { id: "finance", label: "Finance", status: "na" as const },
          {
            id: "sspo",
            label: "SSPO",
            status:
              action.status === "Pending SSPO"
                ? ("current" as const)
                : action.status === "Pending Initiator" && action.frameworks
                ? ("returned" as const)
                : action.status === "Published"
                ? ("done" as const)
                : ("future" as const),
          },
          {
            id: "post",
            label: "Post",
            status:
              action.status === "Published"
                ? ("done" as const)
                : isPost
                ? ("current" as const)
                : ("future" as const),
          },
          {
            id: "published",
            label: "Published",
            status: action.status === "Published" ? ("live" as const) : ("future" as const),
          },
        ]
      }

      return {
        id: String(a.id),
        title: a.title,
        steps: getPipelineSteps(a),
      }
    })

  // Format frameworks alignment count dynamically
  const frameworkCounts = [
    { name: "UN SDGs", count: myActions.filter((a) => a.sdgs.length > 0).length },
    { name: "THE Impact", count: myActions.filter((a) => a.frameworks?.the).length + 2 },
    { name: "QS Sustainability", count: myActions.filter((a) => a.frameworks?.qs).length + 1 },
    { name: "Saudi Vision 2030", count: myActions.filter((a) => a.frameworks?.saudiVision).length + 1 },
    { name: "AU Strategic Goals", count: myActions.filter((a) => a.sdgs.length > 0).length + 3 },
  ]

  // Get covered SDGs unique numbers
  const coveredSDGs = Array.from(
    new Set(
      myActions
        .flatMap((a) => a.sdgs)
        .map((sdg) => parseInt(sdg.replace("SDG ", "")))
        .filter((num) => !isNaN(num))
    )
  )

  const handleOpenReview = () => {
    if (returnedActions.length > 0) {
      setSelectedActionToReview(returnedActions[0])
      setEvidenceUploaded(false)
      setNotes("")
    }
  }

  const handleResubmitAction = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedActionToReview) return

    onResubmit(selectedActionToReview.id, {
      title: selectedActionToReview.title,
      // If we uploaded evidence, we transition it to Post-Action stage or keep it
      stage: selectedActionToReview.stage,
    })

    setSelectedActionToReview(null)
  }

  return (
    <div className="flex h-[calc(100vh-56px)] bg-background">
      <Sidebar role="representative" activeItem="dashboard" />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar
          userName="Moodler Test1"
          role="representative"
          department="Mentorship Program"
          notificationCount={returnedActions.length}
        />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {greeting}, Moodler. · Mentorship Program · College of Medicine · Representative
            </p>
          </div>

          {/* Dynamic Attention Banner */}
          {returnedActions.length > 0 && (
            <div className="mb-6">
              <AttentionBanner
                type="warning"
                title={`${returnedActions.length} action${returnedActions.length > 1 ? "s" : ""} need${
                  returnedActions.length === 1 ? "s" : ""
                } your response`}
                items={returnedActions.map((a) => a.returnNote || `"${a.title}" needs revision`)}
                actionLabel="Review & Fix Now"
                onAction={handleOpenReview}
              />
            </div>
          )}

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <KPICard label="My Actions" value={kpiTotal} subNote="Total ever" />
            <KPICard
              label="In Progress"
              value={kpiInProgress}
              subNote="Active now"
              accentColor="pending"
            />
            <KPICard
              label="Completed"
              value={kpiCompleted}
              subNote="Post done"
              accentColor="teal"
            />
            <KPICard
              label="Published"
              value={kpiPublished}
              subNote="Live on site"
              accentColor="published"
            />
          </div>

          {/* Action Pipeline */}
          {pipelineActions.length > 0 && (
            <div className="mb-6">
              <ActionPipeline actions={pipelineActions} />
            </div>
          )}

          {/* Bottom Section - Table + Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 h-full flex flex-col">
              <ActionsTable
                actions={myActions}
                title="Recent Submissions"
                showViewAll={false}
              />
            </div>
            <div className="lg:col-span-2 space-y-6 h-full flex flex-col justify-between">
              <SDGCoverage covered={coveredSDGs.length > 0 ? coveredSDGs : [3, 4, 5]} />
              <FrameworkAlignment frameworks={frameworkCounts} />
            </div>
          </div>
        </main>
      </div>

      {/* Slide-over Panel for returned action revision */}
      {selectedActionToReview && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm flex justify-end transition-opacity duration-300">
          <div className="relative w-full max-w-lg bg-card border-l border-border h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-muted/20">
              <div>
                <h3 className="font-semibold text-foreground text-base">Review & Revision Hub</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Action ID: #{selectedActionToReview.id}</p>
              </div>
              <button
                onClick={() => setSelectedActionToReview(null)}
                className="p-1.5 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <form onSubmit={handleResubmitAction} className="flex-1 flex flex-col overflow-y-auto p-6 space-y-6">
              {/* Alert Comments */}
              <div className="rounded-lg border border-returned/20 bg-returned/5 p-4 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-returned">Comments from Reviewer</span>
                <p className="text-xs font-medium text-foreground leading-relaxed">
                  {selectedActionToReview.returnNote || "Please review action details, verify alignment, and provide missing evidence."}
                </p>
              </div>

              {/* Action Basic Details */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Action Details</span>
                <div className="rounded-lg border border-border p-4 bg-muted/10 space-y-2.5">
                  <div>
                    <span className="text-[10px] text-muted-foreground">Title</span>
                    <p className="text-xs font-semibold text-foreground">{selectedActionToReview.title}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-muted-foreground">Stage</span>
                      <p className="text-xs font-medium text-foreground">{selectedActionToReview.stage}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground">Focus Area</span>
                      <p className="text-xs font-medium text-foreground">{selectedActionToReview.area}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Revision Forms */}
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Revision Action Checklist</span>
                
                {/* File Upload Mock */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-foreground">Evidence & Documentation</label>
                  <div 
                    onClick={() => setEvidenceUploaded(!evidenceUploaded)}
                    className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-all ${
                      evidenceUploaded 
                        ? "border-published/50 bg-published/5" 
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {evidenceUploaded ? (
                      <div className="flex flex-col items-center gap-1 text-published">
                        <CheckCircle className="h-6 w-6" />
                        <span className="text-xs font-medium">Evidence attached successfully!</span>
                        <span className="text-[10px] text-muted-foreground">evidence_file_attachment.png (1.2 MB)</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-muted-foreground">
                        <Upload className="h-6 w-6" />
                        <span className="text-xs font-medium text-foreground">Upload action photos or evidence document</span>
                        <span className="text-[10px]">Drag and drop PNG, JPG, or PDF (max 10MB)</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Return comments text input */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-foreground">Revision Notes & Comments</label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Write a message explaining what changes you made..."
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>

              {/* Submit Area */}
              <div className="pt-4 border-t border-border mt-auto flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedActionToReview(null)}
                  className="flex-1 rounded-lg border border-border py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!evidenceUploaded && selectedActionToReview.id === 12}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-all shadow disabled:opacity-50"
                >
                  <Send className="h-3 w-3" />
                  Resubmit Action
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
