"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area,
} from "recharts"

// Reusable Custom Premium Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-2.5 shadow-md text-left z-50">
        {label && <p className="text-[10px] font-bold text-foreground mb-1">{label}</p>}
        <div className="space-y-1">
          {payload.map((pld: any) => (
            <div key={pld.name} className="flex items-center gap-1.5 text-[10px]">
              <div 
                className="h-1.5 w-1.5 rounded-full shrink-0" 
                style={{ backgroundColor: pld.color || pld.fill }} 
              />
              <span className="text-muted-foreground font-medium">{pld.name}:</span>
              <span className="text-foreground font-bold">{pld.value}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return null
}

// 1. Approval Activity Chart (HoD)
interface ApprovalActivityData {
  month: string
  approved: number
  returned: number
}

export function ApprovalActivityChart({ data }: { data: ApprovalActivityData[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
          Approval Activity
        </h3>
        <p className="text-[10px] text-muted-foreground mt-0.5 mb-4">Historical flow of actions in the last 6 months</p>
      </div>
      
      <div className="w-full flex-1 min-h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={2}>
            <XAxis
              dataKey="month"
              tick={{ fontSize: 9, fill: "#64748B", fontFamily: "var(--font-sans)", fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 9, fill: "#64748B", fontFamily: "var(--font-sans)", fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              width={18}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(15, 23, 42, 0.03)" }} />
            <Bar dataKey="approved" fill="#4F46E5" radius={[3, 3, 0, 0]} name="Approved" />
            <Bar dataKey="returned" fill="#EF4444" radius={[3, 3, 0, 0]} name="Returned" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex items-center justify-center gap-4 mt-3 border-t border-border pt-3">
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-sm bg-primary" />
          <span className="text-[10px] font-semibold text-muted-foreground">Approved</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-sm bg-returned" />
          <span className="text-[10px] font-semibold text-muted-foreground">Returned</span>
        </div>
      </div>
    </div>
  )
}

// 2. Stage Breakdown Donut (HoD)
interface StageBreakdownData {
  name: string
  value: number
  color: string
}

export function StageBreakdownChart({
  data,
  total,
}: {
  data: StageBreakdownData[]
  total: number
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
          Stage Breakdown
        </h3>
        <p className="text-[10px] text-muted-foreground mt-0.5 mb-3">Department submissions by active lifecycle stage</p>
      </div>
      
      <div className="flex items-center justify-center gap-4 flex-1">
        <div className="relative h-32 w-32 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={38}
                outerRadius={56}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-extrabold text-foreground leading-none">{total}</span>
            <span className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">actions</span>
          </div>
        </div>
        
        <div className="flex-1 space-y-1.5">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-1.5 text-[10px]">
              <div
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-muted-foreground font-semibold truncate max-w-[80px]">
                {item.name}
              </span>
              <span className="font-extrabold text-foreground ml-auto">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// 3. Monthly Trend Chart (SSPO)
interface MonthlyTrendData {
  month: string
  submissions: number
  publications: number
}

export function MonthlyTrendChart({ data }: { data: MonthlyTrendData[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
          Monthly Action Trends
        </h3>
        <p className="text-[10px] text-muted-foreground mt-0.5 mb-4">Submission activity compared against successful publication rate</p>
      </div>
      
      <div className="w-full flex-1 min-h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis
              dataKey="month"
              tick={{ fontSize: 9, fill: "#64748B", fontFamily: "var(--font-sans)", fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 9, fill: "#64748B", fontFamily: "var(--font-sans)", fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              width={18}
            />
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <Tooltip content={<CustomTooltip />} />
            {/* Flat Solid Colors with low opacity - No Gradients */}
            <Area
              type="monotone"
              dataKey="submissions"
              stroke="#4F46E5"
              strokeWidth={2}
              fill="#4F46E5"
              fillOpacity={0.06}
              name="Submissions"
            />
            <Area
              type="monotone"
              dataKey="publications"
              stroke="#10B981"
              strokeWidth={2}
              fill="#10B981"
              fillOpacity={0.06}
              name="Publications"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex items-center justify-center gap-4 mt-3 border-t border-border pt-3">
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-sm bg-primary" />
          <span className="text-[10px] font-semibold text-muted-foreground">Submissions</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-sm bg-published" />
          <span className="text-[10px] font-semibold text-muted-foreground">Publications</span>
        </div>
      </div>
    </div>
  )
}

// 4. Framework Radar Chart (SSPO)
interface FrameworkRadarData {
  framework: string
  score: number
  fullMark: number
}

export function FrameworkRadarChart({ data }: { data: FrameworkRadarData[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
          Framework Alignment Score
        </h3>
        <p className="text-[10px] text-muted-foreground mt-0.5 mb-3">Strategic alignment across key metrics index</p>
      </div>
      
      <div className="w-full flex-1 min-h-[180px] flex items-center justify-center">
        <ResponsiveContainer width="100%" height={180}>
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#E2E8F0" />
            <PolarAngleAxis
              dataKey="framework"
              tick={{ fontSize: 8, fill: "#64748B", fontFamily: "var(--font-sans)", fontWeight: 600 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fontSize: 7, fill: "#64748B" }}
              axisLine={false}
            />
            <Radar
              name="Score"
              dataKey="score"
              stroke="#4F46E5"
              fill="#4F46E5"
              fillOpacity={0.08}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 space-y-2 border-t border-border pt-3">
        {data.map((item) => (
          <div key={item.framework} className="flex items-center gap-2">
            <span className="text-[9px] font-bold text-muted-foreground w-16 truncate">
              {item.framework}
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${item.score}%` }}
              />
            </div>
            <span className="text-[9px] font-extrabold text-foreground w-8 text-right">
              {item.score}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// 5. SDG Heatmap Chart (SSPO)
interface SDGHeatmapData {
  sdg: string
  name: string
  published: number
  verified: number
  inProgress: number
}

export function SDGHeatmapChart({ data }: { data: SDGHeatmapData[] }) {
  const maxTotal = Math.max(
    ...data.map((d) => d.published + d.verified + d.inProgress),
    1
  )

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
          SDG Action Coverage
        </h3>
        <p className="text-[10px] text-muted-foreground mt-0.5 mb-4">University-wide submissions distributed by UN Sustainable Development Goals</p>
      </div>
      
      <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1 flex-1">
        {data.map((item) => {
          const total = item.published + item.verified + item.inProgress
          const hasGap = total === 0
          return (
            <div
              key={item.sdg}
              className={`flex items-center gap-3 ${hasGap ? "opacity-40" : ""}`}
            >
              <span className="text-[9px] font-bold text-foreground w-11 shrink-0 bg-muted px-1.5 py-0.5 rounded text-center">
                {item.sdg.replace("SDG ", "")}
              </span>
              <span className="text-[10px] font-semibold text-muted-foreground w-32 truncate">
                {item.name}
              </span>
              
              <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden flex gap-0.5">
                {item.published > 0 && (
                  <div
                    className="h-full bg-published rounded-l-full"
                    style={{ width: `${(item.published / maxTotal) * 100}%` }}
                    title={`Published: ${item.published}`}
                  />
                )}
                {item.verified > 0 && (
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${(item.verified / maxTotal) * 100}%` }}
                    title={`Verified: ${item.verified}`}
                  />
                )}
                {item.inProgress > 0 && (
                  <div
                    className="h-full bg-secondary-foreground/30 rounded-r-full"
                    style={{ width: `${(item.inProgress / maxTotal) * 100}%` }}
                    title={`In Progress: ${item.inProgress}`}
                  />
                )}
                {hasGap && (
                  <div className="h-full w-full border border-dashed border-border rounded-full" />
                )}
              </div>
              <span className="text-[10px] font-extrabold text-foreground w-6 text-right">
                {total}
              </span>
            </div>
          )
        })}
      </div>
      
      <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-border shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-published" />
          <span className="text-[10px] font-semibold text-muted-foreground">Published</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-[10px] font-semibold text-muted-foreground">Verified</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-secondary-foreground/30" />
          <span className="text-[10px] font-semibold text-muted-foreground">In Progress</span>
        </div>
      </div>
    </div>
  )
}

// 6. Publishing Pipeline Funnel (SSPO)
interface PipelineData {
  stage: string
  count: number
}

export function PublishingPipelineChart({ data }: { data: PipelineData[] }) {
  const maxCount = Math.max(...data.map((d) => d.count), 1)

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
          Publishing Pipeline
        </h3>
        <p className="text-[10px] text-muted-foreground mt-0.5 mb-5">Funnel progression from draft submission to live publication</p>
      </div>
      
      <div className="space-y-4 flex-1 flex flex-col justify-center">
        {data.map((item, index) => (
          <div key={item.stage} className="space-y-1">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-muted-foreground font-semibold">
                {item.stage}
              </span>
              <span className="font-extrabold text-foreground">
                {item.count} Actions
              </span>
            </div>
            
            <div className="h-4 rounded-md bg-muted overflow-hidden">
              <div
                className="h-full rounded-md transition-all duration-500 ease-out bg-primary"
                style={{
                  width: `${(item.count / maxCount) * 100}%`,
                  opacity: 1 - index * 0.18,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// 7. Department Performance Table (SSPO)
interface DepartmentData {
  name: string
  submitted: number
  published: number
  sdgs: number
  lastActive: string
  isOverdue?: boolean
}

export function DepartmentPerformanceTable({ data }: { data: DepartmentData[] }) {
  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden flex flex-col h-full">
      <div className="border-b border-border px-5 py-4 bg-muted/5">
        <h3 className="text-sm font-semibold text-foreground">
          Department Performance Index
        </h3>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/5">
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Department name
              </th>
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Submissions
              </th>
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Published
              </th>
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                SDGs
              </th>
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Activity
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((dept) => (
              <tr
                key={dept.name}
                className="transition-colors hover:bg-accent/30 cursor-pointer"
              >
                <td className="px-5 py-3 text-xs font-bold text-foreground">
                  {dept.name}
                </td>
                <td className="px-5 py-3 text-xs font-semibold text-muted-foreground">
                  {dept.submitted}
                </td>
                <td className="px-5 py-3 text-xs font-bold text-published">
                  {dept.published}
                </td>
                <td className="px-5 py-3 text-xs font-semibold text-muted-foreground">
                  {dept.sdgs}
                </td>
                <td
                  className={`px-5 py-3 text-xs font-medium ${
                    dept.isOverdue ? "text-returned font-bold" : "text-muted-foreground"
                  }`}
                >
                  {dept.lastActive}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
