import { Boxes, GitBranch, LayoutDashboard, Settings, Workflow } from 'lucide-react'

import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, active: false },
  { label: 'Graph', icon: Workflow, active: true },
  { label: 'Services', icon: Boxes, active: false },
  { label: 'Branches', icon: GitBranch, active: false },
  { label: 'Settings', icon: Settings, active: false },
]

export function LeftRail() {
  return (
    <nav className="hidden w-16 shrink-0 flex-col items-center gap-2 border-r border-[hsl(var(--border))] bg-white px-2 py-4 md:flex">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[hsl(var(--foreground))] text-white">
        <Workflow className="h-5 w-5" aria-hidden="true" />
      </div>
      {navItems.map((item) => (
        <button
          key={item.label}
          type="button"
          aria-label={item.label}
          title={item.label}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-md text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]',
            item.active ? 'bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]' : null,
          )}
        >
          <item.icon className="h-5 w-5" aria-hidden="true" />
        </button>
      ))}
    </nav>
  )
}
