import type { Edge, Node } from '@xyflow/react'

export type NodeStatus = 'Healthy' | 'Degraded' | 'Down'
export type InspectorTab = 'config' | 'runtime'

export type AppSummary = {
  id: string
  name: string
  environment: 'Production' | 'Staging' | 'Sandbox'
  owner: string
}

export type ServiceNodeData = {
  label: string
  description: string
  status: NodeStatus
  load: number
  serviceType: 'Service' | 'Database' | 'Worker'
}

export type AppNode = Node<ServiceNodeData, 'service'>
export type AppEdge = Edge

export type AppGraph = {
  nodes: AppNode[]
  edges: AppEdge[]
}
