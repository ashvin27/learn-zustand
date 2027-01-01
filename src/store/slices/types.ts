import type { Product } from '../../data/products'

export interface CartItem extends Product {
  quantity: number
}

// Each slice describes one part of the store: its data and its actions.
export interface CartSlice {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  increaseQuantity: (id: string) => void
}

export interface UiSlice {
  isCartOpen: boolean
  toggleCart: () => void
}

export interface HydrationSlice {
  hasHydrated: boolean
  setHasHydrated: (value: boolean) => void
}

// The whole store is all the slices joined together.
export type CartStoreState = CartSlice & UiSlice & HydrationSlice

// The middlewares that change how `set` works, outermost first.
// Slices need this so their `set` accepts immer updaters and devtools action names.
export type StoreMiddlewares = [['zustand/devtools', never], ['zustand/immer', never]]
