import { create } from 'zustand'
import type { Product } from '../data/products'

// Four states, and only four. Each one carries exactly the data it needs.
type IdleState = { status: 'idle' }
type LoadingState = { status: 'loading' }
type SuccessState = { status: 'success'; products: Product[] }
type ErrorState = { status: 'error'; message: string }

// A discriminated union: the `status` field tells TypeScript which shape we have.
export type ProductsLoad = IdleState | LoadingState | SuccessState | ErrorState

// One place that reads every state. The `never` check makes the compiler
// shout if we ever add a fifth state and forget to handle it here.
export function describeLoad(load: ProductsLoad): string {
  switch (load.status) {
    case 'idle':
      return 'No products loaded yet.'
    case 'loading':
      return 'Loading products…'
    case 'success':
      return `Loaded ${load.products.length} products.`
    case 'error':
      return `Could not load products: ${load.message}`
    default: {
      const exhaustive: never = load
      return exhaustive
    }
  }
}

// The union lives in a field, not at the root of the store.
// `set` merges at the root, so a root union could be half-written.
// A field is replaced whole, so every write must be a complete shape.
type ProductsState = { load: ProductsLoad } // fetchProducts joins in Part 7

export const useProductsStore = create<ProductsState>()(() => ({
  load: { status: 'idle' },
}))
