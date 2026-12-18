import { create } from "zustand";

interface TenantState {
  activeTenantId: string | null;
  setActiveTenant: (tenantId: string) => void;
  clearTenant: () => void;
}

export const useTenantStore = create<TenantState>((set) => ({
  activeTenantId: null,

  setActiveTenant: (tenantId) => set({ activeTenantId: tenantId }),

  clearTenant: () => set({ activeTenantId: null }),
}));
