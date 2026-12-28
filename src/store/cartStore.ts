import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type { Product } from '../data/products'

export interface CartItem extends Product {
  quantity: number
}

interface CartState {
  items: CartItem[]
  isCartOpen: boolean
  hasHydrated: boolean
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  increaseQuantity: (id: string) => void
  toggleCart: () => void
  setHasHydrated: (value: boolean) => void
}

// Middleware order: devtools OUTERMOST, persist in the middle, immer INNERMOST.
// immer innermost is a convention, not a hard rule: it changes how *our* set()
// works, so it sits right next to our code. devtools must stay outermost.
export const useCartStore = create<CartState>()(
  devtools(
    persist(
      immer((set) => ({
        items: [],
        isCartOpen: true,
        hasHydrated: false,

        // Inside set(), `state` is an immer draft: change it directly, return nothing.
        addItem: (product) =>
          set(
            (state) => {
              const existing = state.items.find((item) => item.id === product.id)
              if (existing) {
                existing.quantity += 1
              } else {
                state.items.push({ ...product, quantity: 1 })
              }
            },
            undefined,
            'addItem',
          ),

        removeItem: (id) =>
          set(
            (state) => {
              const index = state.items.findIndex((item) => item.id === id)
              if (index !== -1) {
                state.items.splice(index, 1)
              }
            },
            undefined,
            'removeItem',
          ),

        increaseQuantity: (id) =>
          set(
            (state) => {
              const item = state.items.find((item) => item.id === id)
              if (item) {
                item.quantity += 1
              }
            },
            undefined,
            'increaseQuantity',
          ),

        toggleCart: () =>
          set(
            (state) => {
              state.isCartOpen = !state.isCartOpen
            },
            undefined,
            'toggleCart',
          ),

        // A plain object still works under immer: it is merged like before.
        setHasHydrated: (value) => set({ hasHydrated: value }, undefined, 'setHasHydrated'),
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
