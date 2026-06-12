import { useEdgesState, useNodesState } from '@xyflow/react'
import { useEffect } from 'react'

import { GraphCanvas } from '@/components/canvas/GraphCanvas'
import { AppPanel } from '@/components/layout/AppPanel'
import { LeftRail } from '@/components/layout/LeftRail'
import { TopBar } from '@/components/layout/TopBar'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { useApps } from '@/hooks/useApps'
import { useUiStore } from '@/store/ui-store'
import type { AppEdge, AppNode, ServiceNodeData } from '@/types/graph'

export function AppShell() {
  const appsQuery = useApps()
  const selectedAppId = useUiStore((state) => state.selectedAppId)
  const selectedNodeId = useUiStore((state) => state.selectedNodeId)
  const isMobilePanelOpen = useUiStore((state) => state.isMobilePanelOpen)
  const setSelectedAppId = useUiStore((state) => state.setSelectedAppId)
  const setMobilePanelOpen = useUiStore((state) => state.setMobilePanelOpen)
  const [nodes, setNodes, onNodesChange] = useNodesState<AppNode>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<AppEdge>([])

  useEffect(() => {
    if (!selectedAppId && appsQuery.data?.[0]) {
      setSelectedAppId(appsQuery.data[0].id)
    }
  }, [appsQuery.data, selectedAppId, setSelectedAppId])

  const selectedNode = nodes.find((node) => node.id === selectedNodeId) ?? null

  const updateSelectedNode = (patch: Partial<ServiceNodeData>) => {
    if (!selectedNodeId) {
      return
    }

    setNodes((currentNodes) =>
      currentNodes.map((node) =>
        node.id === selectedNodeId
          ? {
              ...node,
              data: {
                ...node.data,
                ...patch,
              },
            }
          : node,
      ),
    )
  }

  const panel = (
    <AppPanel
      apps={appsQuery.data}
      appsLoading={appsQuery.isLoading}
      appsError={appsQuery.isError}
      selectedNode={selectedNode}
      onRetryApps={() => void appsQuery.refetch()}
      onUpdateNode={updateSelectedNode}
    />
  )

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[hsl(var(--background))]">
      <LeftRail />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px]">
          <section className="min-h-0 overflow-hidden">
            <GraphCanvas
              nodes={nodes}
              edges={edges}
              setNodes={setNodes}
              setEdges={setEdges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
            />
          </section>
          <section className="hidden min-h-0 border-l border-[hsl(var(--border))] lg:block">{panel}</section>
        </main>
      </div>

      <Sheet open={isMobilePanelOpen} onOpenChange={setMobilePanelOpen}>
        <SheetContent className="lg:hidden">{panel}</SheetContent>
      </Sheet>
    </div>
  )
}
