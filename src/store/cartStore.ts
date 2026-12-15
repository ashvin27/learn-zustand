import { create } from 'zustand'
import type { Product } from '../data/products'

export interface CartItem extends Product {
  quantity: number
}

interface CartState {
  items: CartItem[]
  isCartOpen: boolean
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  increaseQuantity: (id: string) => void
  toggleCart: () => void
}

export const useCartStore = create<CartState>()((set) => ({
  items: [],
  isCartOpen: true,

  addItem: (product) =>
    set((state) => {
      const inCart = state.items.some((item) => item.id === product.id)
      if (inCart) {
        return {
          items: state.items.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        }
      }
      return { items: [...state.items, { ...product, quantity: 1 }] }
    }),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  increaseQuantity: (id) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    })),

  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
}))
