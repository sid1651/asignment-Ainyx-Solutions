import { Activity, Cpu, Gauge } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { useUiStore } from '@/store/ui-store'
import type { AppNode, InspectorTab, NodeStatus, ServiceNodeData } from '@/types/graph'

type NodeInspectorProps = {
  node: AppNode | null
  onUpdateNode: (patch: Partial<ServiceNodeData>) => void
}

const statusVariant: Record<NodeStatus, 'healthy' | 'degraded' | 'down'> = {
  Healthy: 'healthy',
  Degraded: 'degraded',
  Down: 'down',
}

const clampLoad = (value: number) => Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0))

export function NodeInspector({ node, onUpdateNode }: NodeInspectorProps) {
  const activeTab = useUiStore((state) => state.activeInspectorTab)
  const setActiveTab = useUiStore((state) => state.setActiveInspectorTab)

  if (!node) {
    return (
      <section className="flex min-h-56 flex-col justify-center rounded-lg border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--background))] p-5 text-center">
        <p className="text-sm font-semibold text-[hsl(var(--foreground))]">No node selected</p>
        <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">Select a service on the canvas to inspect and edit its settings.</p>
      </section>
    )
  }

  return (
    <section className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[hsl(var(--muted-foreground))]">Service Node</p>
          <h2 className="mt-1 text-lg font-semibold text-[hsl(var(--foreground))]">{node.data.label}</h2>
        </div>
        <Badge variant={statusVariant[node.data.status]}>{node.data.status}</Badge>
      </div>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as InspectorTab)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="config">Config</TabsTrigger>
          <TabsTrigger value="runtime">Runtime</TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="node-name">Node name</Label>
            <Input
              id="node-name"
              value={node.data.label}
              onChange={(event) => onUpdateNode({ label: event.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="node-description">Description</Label>
            <Textarea
              id="node-description"
              value={node.data.description}
              onChange={(event) => onUpdateNode({ description: event.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="node-status">Status</Label>
            <select
              id="node-status"
              value={node.data.status}
              onChange={(event) => onUpdateNode({ status: event.target.value as NodeStatus })}
              className="h-9 w-full rounded-md border border-[hsl(var(--border))] bg-white px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
            >
              <option>Healthy</option>
              <option>Degraded</option>
              <option>Down</option>
            </select>
          </div>
        </TabsContent>

        <TabsContent value="runtime" className="space-y-5">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md border border-[hsl(var(--border))] bg-white p-3">
              <Gauge className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
              <p className="mt-2 text-lg font-semibold">{node.data.load}%</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Load</p>
            </div>
            <div className="rounded-md border border-[hsl(var(--border))] bg-white p-3">
              <Cpu className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
              <p className="mt-2 text-lg font-semibold">12</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Pods</p>
            </div>
            <div className="rounded-md border border-[hsl(var(--border))] bg-white p-3">
              <Activity className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
              <p className="mt-2 text-lg font-semibold">38ms</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">P95</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="node-load">Traffic load</Label>
              <Input
                id="node-load"
                type="number"
                min={0}
                max={100}
                value={node.data.load}
                onChange={(event) => onUpdateNode({ load: clampLoad(Number(event.target.value)) })}
                className="w-24"
              />
            </div>
            <Slider
              value={[node.data.load]}
              min={0}
              max={100}
              step={1}
              onValueChange={([value]) => onUpdateNode({ load: clampLoad(value ?? 0) })}
            />
          </div>
        </TabsContent>
      </Tabs>
    </section>
  )
}
