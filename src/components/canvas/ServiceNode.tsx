import { Handle, Position, type NodeProps } from '@xyflow/react'
import { Activity, Database, ServerCog } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { AppNode, NodeStatus } from '@/types/graph'

const statusVariant: Record<NodeStatus, 'healthy' | 'degraded' | 'down'> = {
  Healthy: 'healthy',
  Degraded: 'degraded',
  Down: 'down',
}

export function ServiceNode({ data, selected }: NodeProps<AppNode>) {
  const Icon = data.serviceType === 'Database' ? Database : data.serviceType === 'Worker' ? Activity : ServerCog

  return (
    <div
      className={cn(
        'min-w-56 rounded-lg border bg-white px-4 py-3 shadow-[0_18px_45px_rgb(15_23_42/0.12)] transition',
        selected ? 'border-[hsl(var(--primary))] ring-4 ring-[hsl(var(--primary)/0.12)]' : 'border-[hsl(var(--border))]',
      )}
    >
      <Handle type="target" position={Position.Left} className="!h-3 !w-3 !border-2 !border-white !bg-[hsl(var(--primary))]" />
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{data.label}</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">{data.serviceType}</p>
          </div>
        </div>
        <Badge variant={statusVariant[data.status]}>{data.status}</Badge>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[hsl(var(--muted))]">
        <div className="h-full rounded-full bg-[hsl(var(--accent))]" style={{ width: `${data.load}%` }} />
      </div>
      <Handle type="source" position={Position.Right} className="!h-3 !w-3 !border-2 !border-white !bg-[hsl(var(--primary))]" />
    </div>
  )
}
