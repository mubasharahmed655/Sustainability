"use client"

import { useState, useEffect } from "react"
import { RepresentativeDashboard } from "@/components/dashboard/representative-dashboard"
import { HoDDashboard } from "@/components/dashboard/hod-dashboard"
import { SSPODashboard } from "@/components/dashboard/sspo-dashboard"
import { Check, Info, AlertCircle, X } from "lucide-react"

export type DashboardVariant = "representative" | "hod" | "sspo"

export interface Action {
  id: number
  title: string
  stage: "Pre-Action" | "Post-Action"
  status: "Published" | "Pending HOD" | "Pending SSPO" | "Pending Finance" | "Pending Initiator" | "Not Verified"
  date: string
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
  returnNote?: string
}

const INITIAL_ACTIONS: Action[] = [
  {
    id: 13,
    title: "Stress Mgmt Seminar",
    stage: "Post-Action",
    status: "Published",
    date: "17 May",
    submittedBy: "Moodler Test1",
    daysAgo: 1,
    sdgs: ["SDG 3"],
    area: "Healthcare",
    department: "Mentorship Program · College of Medicine",
    frameworks: {
      the: ["SDG3"],
      qs: "Social Impact",
      saudiVision: "Quality of Life",
    }
  },
  {
    id: 12,
    title: "Women in Leadership",
    stage: "Post-Action",
    status: "Pending Initiator",
    date: "19 May",
    submittedBy: "Moodler Test1",
    daysAgo: 2,
    sdgs: ["SDG 4", "SDG 5"],
    area: "Education",
    department: "Mentorship Program · College of Medicine",
    returnNote: '"Women in Leadership" was returned — add photo evidence',
    frameworks: {
      the: ["SDG4", "SDG5"],
    }
  },
  {
    id: 11,
    title: "Once the Pre-Action is fully approved, the Post-Action step becomes active",
    stage: "Pre-Action",
    status: "Pending HOD",
    date: "19 May",
    submittedBy: "Moodler Test1",
    daysAgo: 12,
    sdgs: ["SDG 4", "SDG 11"],
    area: "Education",
    department: "Mentorship Program · College of Medicine"
  },
  {
    id: 10,
    title: "Ut cumque assumenda",
    stage: "Pre-Action",
    status: "Pending HOD",
    date: "20 Nov",
    submittedBy: "Moodler Test1",
    daysAgo: 3,
    sdgs: ["SDG 13"],
    area: "Operations",
    department: "Mentorship Program · College of Medicine"
  },
  {
    id: 9,
    title: "test",
    stage: "Pre-Action",
    status: "Pending Initiator",
    date: "—",
    submittedBy: "Moodler Test1",
    daysAgo: 45,
    sdgs: [],
    area: "—",
    department: "Mentorship Program · College of Medicine",
    returnNote: '"test" was returned — specify SDGs and project alignment'
  },
  {
    id: 8,
    title: "AI & Robotics Workshop",
    stage: "Post-Action",
    status: "Pending HOD",
    date: "12 May",
    submittedBy: "Ahmed Hassan",
    daysAgo: 5,
    sdgs: ["SDG 4", "SDG 9"],
    area: "Research",
    department: "College of Engineering"
  },
  {
    id: 7,
    title: "Campus Green Initiative",
    stage: "Pre-Action",
    status: "Pending HOD",
    date: "15 May",
    submittedBy: "Sara Ali",
    daysAgo: 2,
    sdgs: ["SDG 11", "SDG 13"],
    area: "Facilities",
    department: "College of Science"
  },
  {
    id: 6,
    title: "Student Mental Health Program",
    stage: "Post-Action",
    status: "Pending HOD",
    date: "16 May",
    submittedBy: "Dr. Mohammed",
    daysAgo: 1,
    sdgs: ["SDG 3"],
    area: "Healthcare",
    department: "College of Medicine"
  },
  {
    id: 3,
    title: "Community Cleanliness Drive",
    stage: "Post-Action",
    status: "Pending SSPO",
    date: "10 Feb",
    submittedBy: "Moodler Test1",
    daysAgo: 96,
    sdgs: ["SDG 3", "SDG 11", "SDG 15"],
    area: "Community",
    department: "Mentorship Program · College of Medicine",
    frameworks: {
      the: ["SDG3", "SDG11"],
      qs: "Environmental Impact",
      saudiVision: "Quality of Life",
    }
  },
  {
    id: 14,
    title: "AI Ethics Workshop",
    stage: "Pre-Action",
    status: "Pending SSPO",
    date: "24 May",
    submittedBy: "Dr. Fatima",
    daysAgo: 5,
    sdgs: ["SDG 4", "SDG 9"],
    area: "Education",
    department: "College of Engineering",
    frameworks: {
      the: ["SDG4", "SDG9"],
      qs: "Governance",
      saudiVision: "Thriving Economy",
    }
  },
  {
    id: 15,
    title: "Water Conservation Campaign",
    stage: "Post-Action",
    status: "Pending HOD",
    date: "28 May",
    submittedBy: "Ahmed K.",
    daysAgo: 3,
    sdgs: ["SDG 6", "SDG 12"],
    area: "Facilities",
    department: "Operations",
    frameworks: {
      the: ["SDG6", "SDG12"],
      qs: "Environmental Impact",
      saudiVision: "Vibrant Society",
    }
  }
]

const variants: { id: DashboardVariant; label: string; description: string }[] = [
  {
    id: "representative",
    label: "Variation A: Overview",
    description: "For Representatives — track personal submissions, see SDG coverage",
  },
  {
    id: "hod",
    label: "Variation B: Approval Hub",
    description: "For Heads of Department — review queue, departmental analytics",
  },
  {
    id: "sspo",
    label: "Variation C: Mission Control",
    description: "For SSPO Admin — university-wide oversight, all frameworks",
  },
]

export interface ToastMessage {
  id: string
  message: string
  type: "success" | "info" | "warning"
}

export default function Page() {
  const [activeVariant, setActiveVariant] = useState<DashboardVariant>("representative")
  const [actions, setActions] = useState<Action[]>(INITIAL_ACTIONS)
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const addToast = (message: string, type: "success" | "info" | "warning" = "success") => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      removeToast(id)
    }, 4000)
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  // Common operations
  const handleApprove = (id: number, role: "hod" | "sspo") => {
    setActions((prevActions) =>
      prevActions.map((action) => {
        if (action.id === id) {
          if (role === "hod") {
            addToast(`"${action.title}" approved and forwarded to SSPO.`, "success")
            return { ...action, status: "Pending SSPO" as const, daysAgo: 0 }
          } else {
            addToast(`"${action.title}" successfully verified and published!`, "success")
            return { ...action, status: "Published" as const, daysAgo: 0 }
          }
        }
        return action
      })
    )
  }

  const handleReturn = (id: number, note: string) => {
    setActions((prevActions) =>
      prevActions.map((action) => {
        if (action.id === id) {
          addToast(`Returned "${action.title}" for revision.`, "warning")
          return {
            ...action,
            status: "Pending Initiator" as const,
            returnNote: note || "Returned for revision by reviewer.",
            daysAgo: 0
          }
        }
        return action
      })
    )
  }

  const handleResubmit = (id: number, updatedFields: Partial<Action>) => {
    setActions((prevActions) =>
      prevActions.map((action) => {
        if (action.id === id) {
          addToast(`Resubmitted "${action.title}" to HoD queue.`, "info")
          return {
            ...action,
            ...updatedFields,
            status: "Pending HOD" as const,
            returnNote: undefined,
            daysAgo: 0
          }
        }
        return action
      })
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Variant Selector - Fixed at top */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="flex items-center justify-between max-w-7xl mx-auto px-6 h-14">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">View mode:</span>
          </div>
          <div className="flex items-center gap-2">
            {variants.map((variant) => (
              <button
                key={variant.id}
                onClick={() => setActiveVariant(variant.id)}
                className={`group relative rounded-md px-3.5 py-1.5 text-xs font-medium transition-all ${
                  activeVariant === variant.id
                    ? "bg-primary text-primary-foreground shadow"
                    : "bg-background border border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {variant.label}
                {/* Tooltip */}
                <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 hidden group-hover:block w-56 rounded-md bg-card border border-border p-2.5 text-[11px] text-foreground shadow-lg z-50 leading-normal">
                  {variant.description}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dashboard Content - with top padding for fixed header */}
      <div className="pt-14">
        {activeVariant === "representative" && (
          <RepresentativeDashboard 
            actions={actions} 
            onResubmit={handleResubmit} 
          />
        )}
        {activeVariant === "hod" && (
          <HoDDashboard 
            actions={actions} 
            onApprove={(id) => handleApprove(id, "hod")} 
            onReturn={handleReturn} 
          />
        )}
        {activeVariant === "sspo" && (
          <SSPODashboard 
            actions={actions} 
            onApprove={(id) => handleApprove(id, "sspo")} 
            onReturn={handleReturn} 
          />
        )}
      </div>

      {/* Toast Notification Container */}
      <div className="fixed bottom-6 right-6 z-50 space-y-2 flex flex-col items-end">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-3 rounded-lg border px-4 py-3 shadow-lg max-w-sm transition-all duration-300 transform translate-y-0 opacity-100 bg-card border-border animate-in slide-in-from-bottom-5`}
          >
            {toast.type === "success" && (
              <Check className="h-5 w-5 text-published shrink-0" />
            )}
            {toast.type === "info" && (
              <Info className="h-5 w-5 text-primary shrink-0" />
            )}
            {toast.type === "warning" && (
              <AlertCircle className="h-5 w-5 text-returned shrink-0" />
            )}
            <p className="text-xs font-medium leading-normal text-foreground">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground shrink-0 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
