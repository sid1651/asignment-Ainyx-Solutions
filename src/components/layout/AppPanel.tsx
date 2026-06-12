import { AlertTriangle, Box, CheckCircle2, Loader2 } from 'lucide-react'

import { NodeInspector } from '@/components/inspector/NodeInspector'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { useUiStore } from '@/store/ui-store'
import type { AppNode, AppSummary, ServiceNodeData } from '@/types/graph'

type AppPanelProps = {
  apps: AppSummary[] | undefined
  appsLoading: boolean
  appsError: boolean
  selectedNode: AppNode | null
  onRetryApps: () => void
  onUpdateNode: (patch: Partial<ServiceNodeData>) => void
}

export function AppPanel({
  apps,
  appsLoading,
  appsError,
  selectedNode,
  onRetryApps,
  onUpdateNode,
}: AppPanelProps) {
  const selectedAppId = useUiStore((state) => state.selectedAppId)
  const setSelectedAppId = useUiStore((state) => state.setSelectedAppId)

  return (
    <aside className="flex h-full flex-col bg-white">
      <div className="border-b border-[hsl(var(--border))] px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[hsl(var(--muted-foreground))]">Workspace</p>
        <h2 className="mt-1 text-lg font-semibold text-[hsl(var(--foreground))]">Apps</h2>
      </div>

      <div className="space-y-3 p-4">
        {appsLoading ? (
          <>
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </>
        ) : null}

        {appsError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-red-700">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Apps unavailable
            </div>
            <Button variant="outline" size="sm" className="mt-3 bg-white" onClick={onRetryApps}>
              Retry
            </Button>
          </div>
        ) : null}

        {apps?.map((app) => {
          const isActive = app.id === selectedAppId

          return (
            <button
              key={app.id}
              type="button"
              onClick={() => setSelectedAppId(app.id)}
              className={cn(
                'w-full rounded-lg border p-3 text-left transition hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.05)]',
                isActive
                  ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.08)]'
                  : 'border-[hsl(var(--border))] bg-white',
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[hsl(var(--foreground))] text-white">
                    <Box className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{app.name}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">{app.owner}</p>
                  </div>
                </div>
                {isActive ? <CheckCircle2 className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" /> : null}
              </div>
              <p className="mt-3 text-xs font-medium text-[hsl(var(--muted-foreground))]">{app.environment}</p>
            </button>
          )
        })}
      </div>

      <Separator />

      <div className="min-h-0 flex-1 overflow-y-auto p-5">
        <NodeInspector node={selectedNode} onUpdateNode={onUpdateNode} />
      </div>

      <div className="border-t border-[hsl(var(--border))] px-5 py-3 text-xs text-[hsl(var(--muted-foreground))]">
        {selectedNode ? 'Inspector edits update ReactFlow node data.' : 'Click a node to open the inspector.'}
        {appsLoading ? <Loader2 className="ml-2 inline h-3 w-3 animate-spin" aria-hidden="true" /> : null}
      </div>
    </aside>
  )
}
