import type { StateCreator } from 'zustand'
import type { CartStoreState, HydrationSlice, StoreMiddlewares } from './types'

export const createHydrationSlice: StateCreator<
  CartStoreState,
  StoreMiddlewares,
  [],
  HydrationSlice
> = (set) => ({
  hasHydrated: false,

  // A plain object still works under immer: it is merged like before.
  setHasHydrated: (value) => set({ hasHydrated: value }, undefined, 'setHasHydrated'),
})
