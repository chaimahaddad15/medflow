import { create } from 'zustand';

interface UiState {
  sidebarOpen: boolean;
  dark: boolean;
  toggleSidebar: () => void;
  setSidebar: (v: boolean) => void;
  toggleDark: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: false,
  dark: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebar: (v) => set({ sidebarOpen: v }),
  toggleDark: () => set((s) => ({ dark: !s.dark })),
}));