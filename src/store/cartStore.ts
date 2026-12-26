import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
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

// Middleware order: devtools OUTERMOST, persist INNER.
// devtools then logs every set() call, including the one persist
// runs itself when it reads localStorage back on load.
export const useCartStore = create<CartState>()(
  devtools(
    persist(
      (set) => ({
        items: [],
        isCartOpen: true,
        hasHydrated: false,

        addItem: (product) =>
          set(
            (state) => {
              const inCart = state.items.some((item) => item.id === product.id)
              if (inCart) {
                return {
                  items: state.items.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
                  ),
                }
              }
              return { items: [...state.items, { ...product, quantity: 1 }] }
            },
            undefined,
            'addItem',
          ),

        removeItem: (id) =>
          set(
            (state) => ({ items: state.items.filter((item) => item.id !== id) }),
            undefined,
            'removeItem',
          ),

        increaseQuantity: (id) =>
          set(
            (state) => ({
              items: state.items.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            }),
            undefined,
            'increaseQuantity',
          ),

        toggleCart: () =>
          set((state) => ({ isCartOpen: !state.isCartOpen }), undefined, 'toggleCart'),

        setHasHydrated: (value) => set({ hasHydrated: value }, undefined, 'setHasHydrated'),
      }),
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
