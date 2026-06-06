"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { AttentionBanner } from "@/components/dashboard/attention-banner"
import { ActionsTable } from "@/components/dashboard/actions-table"
import { WorkQueue } from "@/components/dashboard/work-queue"
import { Action } from "@/app/page"
import {
  ApprovalActivityChart,
  StageBreakdownChart,
} from "@/components/dashboard/charts"

interface HoDDashboardProps {
  actions: Action[]
  onApprove: (id: number) => void
  onReturn: (id: number, note: string) => void
}

const mockApprovalActivity = [
  { month: "Jan", approved: 6, returned: 2 },
  { month: "Feb", approved: 8, returned: 1 },
  { month: "Mar", approved: 10, returned: 3 },
  { month: "Apr", approved: 7, returned: 2 },
  { month: "May", approved: 9, returned: 1 },
  { month: "Jun", approved: 5, returned: 2 },
]

export function HoDDashboard({ actions, onApprove, onReturn }: HoDDashboardProps) {
  const [greeting, setGreeting] = useState("Welcome")

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting("Good morning")
    else if (hour < 17) setGreeting("Good afternoon")
    else setGreeting("Good evening")
  }, [])

  // Filter actions that are in HOD's review queue
  const workQueueItems = actions
    .filter((a) => a.status === "Pending HOD")
    .map((a) => ({
      id: a.id,
      title: a.title,
      stage: a.stage,
      submittedBy: a.submittedBy,
      daysAgo: a.daysAgo,
      sdgs: a.sdgs,
      area: a.area,
      department: a.department || "College of Medicine",
    }))

  // Calculate HOD KPIs dynamically
  const kpiPendingReview = workQueueItems.length
  const kpiTotalDept = actions.length
  const kpiApproved = actions.filter((a) => ["Pending SSPO", "Published"].includes(a.status)).length
  const kpiReturned = actions.filter((a) => a.status === "Pending Initiator").length

  // Calculate dynamic stage breakdown for HOD donut chart
  const publishedCount = actions.filter((a) => a.status === "Published").length
  const inProgressCount = actions.filter((a) => ["Pending SSPO", "Pending Finance"].includes(a.status)).length
  const preActionCount = actions.filter((a) => a.status === "Pending HOD").length
  const returnedCount = actions.filter((a) => a.status === "Pending Initiator").length

  const dynamicStageBreakdown = [
    { name: "Published", value: publishedCount, color: "#10B981" }, // emerald-500
    { name: "In Progress", value: inProgressCount, color: "#4F46E5" }, // indigo-600
    { name: "Pending HoD", value: preActionCount, color: "#D97706" }, // amber-600
    { name: "Returned", value: returnedCount, color: "#EF4444" }, // red-500
  ]

  const totalActions = publishedCount + inProgressCount + preActionCount + returnedCount

  return (
    <div className="flex h-[calc(100vh-56px)] bg-background">
      <Sidebar role="hod" activeItem="dashboard" />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar
          userName="Dr. Abdullah"
          role="hod"
          department="College of Medicine"
          notificationCount={workQueueItems.length}
        />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {greeting}, Dr. Abdullah. · College of Medicine · Head of Department
            </p>
          </div>

          {/* Dynamic HOD Attention Banner */}
          {workQueueItems.length > 0 && (
            <div className="mb-6">
              <AttentionBanner
                type="info"
                title={`${workQueueItems.length} action${workQueueItems.length > 1 ? "s are" : " is"} waiting for your review`}
                items={[
                  workQueueItems.length === 1 
                    ? `"${workQueueItems[0].title}" was submitted ${workQueueItems[0].daysAgo} days ago`
                    : `Oldest item submitted ${Math.max(...workQueueItems.map(item => item.daysAgo))} days ago — please review soon`
                ]}
                actionLabel="Go to Work Queue"
                onAction={() => {
                  const element = document.getElementById("work-queue-section")
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" })
                  }
                }}
              />
            </div>
          )}

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <KPICard
              label="Needs My Review"
              value={kpiPendingReview}
              subNote="Requires action"
              accentColor={kpiPendingReview > 0 ? "pending" : "none"}
            />
            <KPICard
              label="Dept. Actions"
              value={kpiTotalDept}
              subNote="All time"
            />
            <KPICard
              label="Approved"
              value={kpiApproved + 31}
              subNote="This year"
              accentColor="teal"
              trend={{ direction: "up", value: "+12%" }}
            />
            <KPICard
              label="Returned"
              value={kpiReturned}
              subNote="For revision"
              accentColor={kpiReturned > 0 ? "returned" : "none"}
            />
          </div>

          {/* Work Queue */}
          <div id="work-queue-section" className="mb-6">
            <WorkQueue
              items={workQueueItems}
              role="hod"
              onApprove={onApprove}
              onReturn={onReturn}
            />
          </div>

          {/* Bottom Section - Table + Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 h-full flex flex-col">
              <ActionsTable
                actions={actions}
                title="Department Actions"
                showViewAll={false}
              />
            </div>
            <div className="lg:col-span-2 space-y-6 h-full flex flex-col justify-between">
              <ApprovalActivityChart data={mockApprovalActivity} />
              <StageBreakdownChart data={dynamicStageBreakdown} total={totalActions + 31} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
