import type { AppGraph, AppSummary } from '@/types/graph'

const apps: AppSummary[] = [
  {
    id: 'commerce',
    name: 'Commerce Core',
    environment: 'Production',
    owner: 'Platform',
  },
  {
    id: 'growth',
    name: 'Growth Console',
    environment: 'Staging',
    owner: 'Revenue',
  },
  {
    id: 'ops',
    name: 'Ops Monitor',
    environment: 'Sandbox',
    owner: 'SRE',
  },
]

const graphs: Record<string, AppGraph> = {
  commerce: {
    nodes: [
      {
        id: 'api-gateway',
        type: 'service',
        position: { x: 40, y: 120 },
        data: {
          label: 'API Gateway',
          description: 'Public entrypoint for storefront and partner traffic.',
          status: 'Healthy',
          load: 42,
          serviceType: 'Service',
        },
      },
      {
        id: 'checkout',
        type: 'service',
        position: { x: 330, y: 40 },
        data: {
          label: 'Checkout Service',
          description: 'Owns cart validation, order creation, and payment handoff.',
          status: 'Degraded',
          load: 67,
          serviceType: 'Service',
        },
      },
      {
        id: 'orders-db',
        type: 'service',
        position: { x: 640, y: 160 },
        data: {
          label: 'Orders DB',
          description: 'Primary transactional database for order history.',
          status: 'Healthy',
          load: 55,
          serviceType: 'Database',
        },
      },
    ],
    edges: [
      { id: 'api-checkout', source: 'api-gateway', target: 'checkout', animated: true },
      { id: 'checkout-orders', source: 'checkout', target: 'orders-db' },
    ],
  },
  growth: {
    nodes: [
      {
        id: 'campaigns',
        type: 'service',
        position: { x: 80, y: 80 },
        data: {
          label: 'Campaign API',
          description: 'Schedules campaigns and validates audience rules.',
          status: 'Healthy',
          load: 35,
          serviceType: 'Service',
        },
      },
      {
        id: 'segments',
        type: 'service',
        position: { x: 370, y: 190 },
        data: {
          label: 'Segments Worker',
          description: 'Builds customer segments from event streams.',
          status: 'Healthy',
          load: 48,
          serviceType: 'Worker',
        },
      },
      {
        id: 'warehouse',
        type: 'service',
        position: { x: 650, y: 80 },
        data: {
          label: 'Analytics DB',
          description: 'Read-optimized warehouse mirror for campaign analytics.',
          status: 'Degraded',
          load: 71,
          serviceType: 'Database',
        },
      },
    ],
    edges: [
      { id: 'campaigns-segments', source: 'campaigns', target: 'segments' },
      { id: 'segments-warehouse', source: 'segments', target: 'warehouse', animated: true },
    ],
  },
  ops: {
    nodes: [
      {
        id: 'collector',
        type: 'service',
        position: { x: 80, y: 140 },
        data: {
          label: 'Metric Collector',
          description: 'Receives service metrics and normalizes labels.',
          status: 'Healthy',
          load: 29,
          serviceType: 'Worker',
        },
      },
      {
        id: 'rules',
        type: 'service',
        position: { x: 360, y: 60 },
        data: {
          label: 'Alert Rules',
          description: 'Evaluates threshold and anomaly rules.',
          status: 'Healthy',
          load: 38,
          serviceType: 'Service',
        },
      },
      {
        id: 'pager',
        type: 'service',
        position: { x: 650, y: 180 },
        data: {
          label: 'Pager Relay',
          description: 'Routes incidents to the correct escalation policy.',
          status: 'Down',
          load: 8,
          serviceType: 'Service',
        },
      },
    ],
    edges: [
      { id: 'collector-rules', source: 'collector', target: 'rules' },
      { id: 'rules-pager', source: 'rules', target: 'pager', animated: true },
    ],
  },
}

let forceGraphError = false

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))
const clone = <T>(value: T): T => structuredClone(value)

export function setForceGraphError(nextValue: boolean) {
  forceGraphError = nextValue
}

export function getForceGraphError() {
  return forceGraphError
}

export async function getApps(): Promise<AppSummary[]> {
  await sleep(450)
  return clone(apps)
}

export async function getAppGraph(appId: string): Promise<AppGraph> {
  await sleep(650)

  if (forceGraphError) {
    throw new Error('Mock graph endpoint failed. Turn off API error mode and retry.')
  }

  const graph = graphs[appId]
  if (!graph) {
    throw new Error(`No mock graph found for app "${appId}".`)
  }

  return clone(graph)
}
