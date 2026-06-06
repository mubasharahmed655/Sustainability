"use client"

interface Framework {
  name: string
  count: number
}

interface FrameworkAlignmentProps {
  frameworks: Framework[]
  maxCount?: number
}

export function FrameworkAlignment({ frameworks, maxCount }: FrameworkAlignmentProps) {
  const max = maxCount || Math.max(...frameworks.map((f) => f.count))

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">Framework Alignment</h3>

      <div className="space-y-3">
        {frameworks.map((framework) => (
          <div key={framework.name} className="group">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                {framework.name}
              </span>
              <span className="text-xs font-medium text-foreground">
                {framework.count} actions
              </span>
            </div>
            <div className="h-2 rounded-full bg-border overflow-hidden">
              <div
                className="h-full rounded-full bg-teal transition-all duration-500 ease-out"
                style={{ width: `${(framework.count / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
