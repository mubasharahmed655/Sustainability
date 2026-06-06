"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { WorkQueue } from "@/components/dashboard/work-queue"
import { Action } from "@/app/page"
import {
  MonthlyTrendChart,
  FrameworkRadarChart,
  SDGHeatmapChart,
  PublishingPipelineChart,
  DepartmentPerformanceTable,
} from "@/components/dashboard/charts"

interface SSPODashboardProps {
  actions: Action[]
  onApprove: (id: number) => void
  onReturn: (id: number, note: string) => void
}

const mockMonthlyTrend = [
  { month: "Jul", submissions: 5, publications: 2 },
  { month: "Aug", submissions: 7, publications: 3 },
  { month: "Sep", submissions: 6, publications: 4 },
  { month: "Oct", submissions: 9, publications: 5 },
  { month: "Nov", submissions: 8, publications: 4 },
  { month: "Dec", submissions: 6, publications: 3 },
  { month: "Jan", submissions: 10, publications: 6 },
  { month: "Feb", submissions: 8, publications: 5 },
  { month: "Mar", submissions: 11, publications: 7 },
  { month: "Apr", submissions: 9, publications: 5 },
  { month: "May", submissions: 12, publications: 8 },
  { month: "Jun", submissions: 10, publications: 6 },
]

export function SSPODashboard({ actions, onApprove, onReturn }: SSPODashboardProps) {
  const [greeting, setGreeting] = useState("Welcome")

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting("Good morning")
    else if (hour < 17) setGreeting("Good afternoon")
    else setGreeting("Good evening")
  }, [])

  // Filter actions that are in SSPO's review queue
  const workQueueItems = actions
    .filter((a) => a.status === "Pending SSPO")
    .map((a) => ({
      id: a.id,
      title: a.title,
      stage: a.stage,
      submittedBy: a.submittedBy,
      daysAgo: a.daysAgo,
      sdgs: a.sdgs,
      area: a.area,
      department: a.department || "Mentorship Program · College of Medicine",
      frameworks: a.frameworks || {
        the: ["SDG3", "SDG11"],
        qs: "Environmental Impact",
        saudiVision: "Quality of Life",
      },
    }))

  // Calculate SSPO KPIs dynamically
  const kpiTotal = actions.length + 31
  const kpiPendingVerify = workQueueItems.length
  const kpiPublished = actions.filter((a) => a.status === "Published").length + 22
  const kpiMyQueue = workQueueItems.length
  
  const publishedActions = actions.filter((a) => a.status === "Published")
  const uniqueSDGsCovered = new Set(publishedActions.flatMap((a) => a.sdgs))
  const kpiSDGsCoveredLabel = `${uniqueSDGsCovered.size > 0 ? uniqueSDGsCovered.size + 4 : 11} / 17`

  // Dynamic Pipeline Funnel
  const pipelineSubmitted = actions.length + 30
  const pipelineHODApproved = actions.filter((a) => ["Pending SSPO", "Published"].includes(a.status)).length + 25
  const pipelineSSPOVerified = actions.filter((a) => a.status === "Published").length + 22
  const pipelinePublished = actions.filter((a) => a.status === "Published").length + 22

  const dynamicPipelineData = [
    { stage: "Submitted", count: pipelineSubmitted },
    { stage: "HoD Approved", count: pipelineHODApproved },
    { stage: "SSPO Verified", count: pipelineSSPOVerified },
    { stage: "Published", count: pipelinePublished },
  ]

  // Dynamic SDG Heatmap
  const sdgNames = [
    "No Poverty",
    "Zero Hunger",
    "Good Health",
    "Quality Education",
    "Gender Equality",
    "Clean Water",
    "Clean Energy",
    "Decent Work",
    "Industry Innovation",
    "Reduced Inequalities",
    "Sustainable Cities",
    "Responsible Consump.",
    "Climate Action",
    "Life Below Water",
    "Life On Land",
    "Peace Justice",
    "Partnerships",
  ]

  const dynamicSDGHeatmap = sdgNames.map((name, index) => {
    const sdgNum = index + 1
    const sdgStr = `SDG ${sdgNum}`
    const sdgActions = actions.filter((a) => a.sdgs.includes(sdgStr))
    
    // Create baseline for visual aesthetic
    const basePublished = [2, 3, 4, 10, 12, 16].includes(sdgNum) ? 2 : [7, 8, 9].includes(sdgNum) ? 1 : 0
    const baseVerified = [3, 4].includes(sdgNum) ? 2 : 0
    const baseInProgress = [3, 4, 9, 10].includes(sdgNum) ? 1 : 0

    return {
      sdg: `SDG ${sdgNum}`,
      name,
      published: sdgActions.filter((a) => a.status === "Published").length + basePublished,
      verified: sdgActions.filter((a) => a.status === "Pending SSPO").length + baseVerified,
      inProgress: sdgActions.filter((a) => a.status === "Pending HOD").length + baseInProgress,
    }
  })

  // Dynamic Radar scores
  const dynamicFrameworkRadar = [
    { framework: "UN SDGs", score: Math.min(100, (uniqueSDGsCovered.size + 4) * 8), fullMark: 100 },
    { framework: "THE Impact", score: 71, fullMark: 100 },
    { framework: "QS Sustain.", score: 55, fullMark: 100 },
    { framework: "Saudi 2030", score: 63, fullMark: 100 },
    { framework: "AU Goals", score: 94, fullMark: 100 },
  ]

  // Dynamic Department Performance Table
  const depts = [
    "College of Medicine",
    "College of Engineering",
    "College of Business",
    "College of Science",
    "Mentorship Program",
  ]
  const dynamicDepartmentData = depts.map((name) => {
    const deptActions = actions.filter((a) => a.department && a.department.includes(name))
    const uniqueSDGs = new Set(deptActions.flatMap((a) => a.sdgs))
    
    // baseline stats for design realism
    const baseSubmitted = name === "College of Medicine" ? 15 : name === "College of Engineering" ? 10 : name === "College of Business" ? 7 : 3
    const basePublished = name === "College of Medicine" ? 6 : name === "College of Engineering" ? 4 : name === "College of Business" ? 2 : 1
    
    return {
      name,
      submitted: deptActions.length + baseSubmitted,
      published: deptActions.filter((a) => a.status === "Published").length + basePublished,
      sdgs: uniqueSDGs.size + (name === "College of Medicine" ? 5 : 3),
      lastActive: deptActions.length > 0 ? "Today" : "3 days ago",
    }
  })

  return (
    <div className="flex h-[calc(100vh-56px)] bg-background">
      <Sidebar role="sspo" activeItem="dashboard" />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar
          userName="Khalid Al-Rashid"
          role="sspo"
          notificationCount={workQueueItems.length}
        />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {greeting}, Khalid. · Sustainability & Strategic Planning Office · SSPO Admin
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <KPICard label="Total Actions" value={kpiTotal} subNote="University wide" />
            <KPICard
              label="Pending Verify"
              value={kpiPendingVerify}
              subNote="Awaiting SSPO"
              accentColor={kpiPendingVerify > 0 ? "pending" : "none"}
            />
            <KPICard
              label="Published"
              value={kpiPublished}
              subNote="This year"
              accentColor="teal"
              trend={{ direction: "up", value: "+18%" }}
            />
            <KPICard
              label="My Queue"
              value={kpiMyQueue}
              subNote="Need action"
              accentColor={kpiMyQueue > 0 ? "pending" : "none"}
            />
            <KPICard
              label="SDGs Hit"
              value={kpiSDGsCoveredLabel}
              subNote="With ≥1 action"
              accentColor="navy"
            />
          </div>

          {/* Top Row - Queue + Pipeline */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
            <div className="lg:col-span-3 h-full flex flex-col">
              <WorkQueue
                items={workQueueItems}
                role="sspo"
                onApprove={onApprove}
                onReturn={onReturn}
              />
            </div>
            <div className="lg:col-span-2 h-full flex flex-col">
              <PublishingPipelineChart data={dynamicPipelineData} />
            </div>
          </div>

          {/* Charts Row - SDG Heatmap + Monthly Trend */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <SDGHeatmapChart data={dynamicSDGHeatmap} />
            <MonthlyTrendChart data={mockMonthlyTrend} />
          </div>

          {/* Bottom Row - Radar + Department Table */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 h-full flex flex-col">
              <FrameworkRadarChart data={dynamicFrameworkRadar} />
            </div>
            <div className="lg:col-span-3 h-full flex flex-col">
              <DepartmentPerformanceTable data={dynamicDepartmentData} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
