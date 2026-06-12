import { create } from 'zustand'

import type { InspectorTab } from '@/types/graph'

type UiState = {
  selectedAppId: string | null
  selectedNodeId: string | null
  isMobilePanelOpen: boolean
  activeInspectorTab: InspectorTab
  setSelectedAppId: (appId: string) => void
  setSelectedNodeId: (nodeId: string | null) => void
  setMobilePanelOpen: (isOpen: boolean) => void
  setActiveInspectorTab: (tab: InspectorTab) => void
}

export const useUiStore = create<UiState>((set) => ({
  selectedAppId: null,
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',
  setSelectedAppId: (appId) =>
    set({
      selectedAppId: appId,
      selectedNodeId: null,
    }),
  setSelectedNodeId: (nodeId) => set({ selectedNodeId: nodeId }),
  setMobilePanelOpen: (isOpen) => set({ isMobilePanelOpen: isOpen }),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
}))
