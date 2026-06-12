import { useQuery } from '@tanstack/react-query'

import { getAppGraph } from '@/mocks/api'

export function useAppGraph(appId: string | null) {
  return useQuery({
    queryKey: ['apps', appId, 'graph'],
    queryFn: () => getAppGraph(appId ?? ''),
    enabled: Boolean(appId),
  })
}
