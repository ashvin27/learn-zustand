import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { createCartSlice } from './slices/cartSlice'
import { createHydrationSlice } from './slices/hydrationSlice'
import type { CartStoreState } from './slices/types'
import { createUiSlice } from './slices/uiSlice'

export type { CartItem, CartStoreState } from './slices/types'

// One store, built from three slices. Each slice gets the same set/get/store,
// so they all read and write the one shared state.
// Middleware order: devtools OUTERMOST, persist in the middle, immer INNERMOST.
export const useCartStore = create<CartStoreState>()(
  devtools(
    persist(
      immer((...a) => ({
        ...createCartSlice(...a),
        ...createUiSlice(...a),
        ...createHydrationSlice(...a),
      })),
      {
        name: 'cart-storage', // the localStorage key
        // Save only the items. isCartOpen is UI, so let it reset on load.
        partialize: (state) => ({ items: state.items }),
        // Runs once, after localStorage has been read and merged back in.
        onRehydrateStorage: () => (state) => {
          state?.setHasHydrated(true)
        },
      },
    ),
    { name: 'cartStore' },
  ),
)
