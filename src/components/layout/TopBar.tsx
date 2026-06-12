import { useQueryClient } from '@tanstack/react-query'
import { Menu, RefreshCw, ServerCrash } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { getForceGraphError, setForceGraphError } from '@/mocks/api'
import { useUiStore } from '@/store/ui-store'

export function TopBar() {
  const queryClient = useQueryClient()
  const setMobilePanelOpen = useUiStore((state) => state.setMobilePanelOpen)
  const selectedAppId = useUiStore((state) => state.selectedAppId)
  const [isErrorMode, setIsErrorMode] = useState(getForceGraphError)

  const toggleErrorMode = () => {
    const nextValue = !isErrorMode
    setForceGraphError(nextValue)
    setIsErrorMode(nextValue)
    if (selectedAppId) {
      void queryClient.invalidateQueries({ queryKey: ['apps', selectedAppId, 'graph'] })
    }
  }

  const refreshGraph = () => {
    if (selectedAppId) {
      void queryClient.invalidateQueries({ queryKey: ['apps', selectedAppId, 'graph'] })
    }
  }

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[hsl(var(--border))] bg-white px-4 lg:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobilePanelOpen(true)} aria-label="Open app panel">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-[hsl(var(--foreground))]">App Graph Builder</p>
          <p className="hidden text-xs text-[hsl(var(--muted-foreground))] sm:block">Service topology canvas</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant={isErrorMode ? 'danger' : 'outline'} size="sm" onClick={toggleErrorMode}>
          <ServerCrash className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{isErrorMode ? 'Error On' : 'API Error'}</span>
        </Button>
        <Button variant="outline" size="sm" onClick={refreshGraph} disabled={!selectedAppId}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Refresh</span>
        </Button>
      </div>
    </header>
  )
}
