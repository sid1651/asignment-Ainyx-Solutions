import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  addEdge,
  useReactFlow,
  type Connection,
  type OnEdgesChange,
  type OnNodesDelete,
  type OnNodesChange,
  type NodeMouseHandler,
} from '@xyflow/react'
import { AlertTriangle, Loader2, Plus } from 'lucide-react'
import { useCallback, useEffect } from 'react'
import type { Dispatch, SetStateAction } from 'react'

import { Button } from '@/components/ui/button'
import { useAppGraph } from '@/hooks/useAppGraph'
import { useUiStore } from '@/store/ui-store'
import type { AppEdge, AppNode, ServiceNodeData } from '@/types/graph'

import { ServiceNode } from './ServiceNode'

const nodeTypes = {
  service: ServiceNode,
}

type GraphCanvasProps = {
  nodes: AppNode[]
  edges: AppEdge[]
  setNodes: Dispatch<SetStateAction<AppNode[]>>
  setEdges: Dispatch<SetStateAction<AppEdge[]>>
  onNodesChange: OnNodesChange<AppNode>
  onEdgesChange: OnEdgesChange<AppEdge>
}

let nextNodeIndex = 1

export function GraphCanvas({
  nodes,
  edges,
  setNodes,
  setEdges,
  onNodesChange,
  onEdgesChange,
}: GraphCanvasProps) {
  const selectedAppId = useUiStore((state) => state.selectedAppId)
  const selectedNodeId = useUiStore((state) => state.selectedNodeId)
  const setSelectedNodeId = useUiStore((state) => state.setSelectedNodeId)
  const setMobilePanelOpen = useUiStore((state) => state.setMobilePanelOpen)
  const { data, isLoading, isError, error, refetch } = useAppGraph(selectedAppId)
  const { fitView } = useReactFlow()

  useEffect(() => {
    if (!data) {
      return
    }

    setNodes(data.nodes)
    setEdges(data.edges)
    setSelectedNodeId(null)
    window.setTimeout(() => fitView({ padding: 0.2, duration: 500 }), 0)
  }, [data, fitView, setEdges, setNodes, setSelectedNodeId])

  const openInspectorOnMobile = useCallback(() => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      setMobilePanelOpen(true)
    }
  }, [setMobilePanelOpen])

  const handleNodeClick: NodeMouseHandler<AppNode> = useCallback(
    (_event, node) => {
      setSelectedNodeId(node.id)
      openInspectorOnMobile()
    },
    [openInspectorOnMobile, setSelectedNodeId],
  )

  const handlePaneClick = useCallback(() => {
    setSelectedNodeId(null)
  }, [setSelectedNodeId])

  const handleNodesDelete: OnNodesDelete<AppNode> = useCallback(
    (deletedNodes) => {
      if (deletedNodes.some((node) => node.id === selectedNodeId)) {
        setSelectedNodeId(null)
      }
    },
    [selectedNodeId, setSelectedNodeId],
  )

  const handleConnect = useCallback(
    (connection: Connection) => {
      setEdges((currentEdges) => addEdge({ ...connection, animated: true }, currentEdges))
    },
    [setEdges],
  )

  const handleAddNode = useCallback(() => {
    const id = `service-${Date.now()}`
    const nodeData: ServiceNodeData = {
      label: `New Service ${nextNodeIndex}`,
      description: 'Describe what this service owns.',
      status: 'Healthy',
      load: 25,
      serviceType: 'Service',
    }
    nextNodeIndex += 1

    setNodes((currentNodes) => [
      ...currentNodes,
      {
        id,
        type: 'service',
        position: { x: 160 + currentNodes.length * 48, y: 120 + currentNodes.length * 26 },
        data: nodeData,
      },
    ])
    setSelectedNodeId(id)
    openInspectorOnMobile()
  }, [openInspectorOnMobile, setNodes, setSelectedNodeId])

  if (!selectedAppId) {
    return (
      <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] [background-size:22px_22px]">
        <div className="max-w-sm text-center">
          <p className="text-sm font-semibold text-[hsl(var(--foreground))]">Select an app to load its service graph.</p>
          <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">The graph is fetched through the mock API and cached by TanStack Query.</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center bg-[hsl(var(--background))]">
        <div className="flex items-center gap-3 rounded-md border border-[hsl(var(--border))] bg-white px-4 py-3 text-sm shadow-sm">
          <Loader2 className="h-4 w-4 animate-spin text-[hsl(var(--primary))]" aria-hidden="true" />
          Loading graph
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex h-full items-center justify-center bg-[hsl(var(--background))] p-6">
        <div className="max-w-md rounded-lg border border-red-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 text-red-700">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            <p className="font-semibold">Graph request failed</p>
          </div>
          <p className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">
            {error instanceof Error ? error.message : 'The mock endpoint returned an unknown error.'}
          </p>
          <Button className="mt-4" variant="outline" onClick={() => void refetch()}>
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full">
      <div className="absolute left-4 top-4 z-10 flex gap-2">
        <Button variant="outline" size="sm" onClick={() => fitView({ padding: 0.2, duration: 500 })}>
          Fit
        </Button>
        <Button variant="primary" size="sm" onClick={handleAddNode}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Node
        </Button>
      </div>
      <ReactFlow<AppNode, AppEdge>
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={handleConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        onNodesDelete={handleNodesDelete}
        deleteKeyCode={['Backspace', 'Delete']}
        fitView
        minZoom={0.35}
        maxZoom={1.6}
        className="bg-[hsl(var(--background))]"
      >
        <Background variant={BackgroundVariant.Dots} gap={22} size={1.6} color="hsl(var(--border))" />
        <MiniMap pannable zoomable nodeStrokeWidth={3} className="!border !border-[hsl(var(--border))] !bg-white" />
        <Controls position="bottom-left" />
      </ReactFlow>
    </div>
  )
}
