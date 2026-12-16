import { create } from 'zustand'
import type { Product } from '../data/products'

// Four states, and only four. Each one carries exactly the data it needs.
type IdleState = { status: 'idle' }
type LoadingState = { status: 'loading' }
type SuccessState = { status: 'success'; products: Product[] }
type ErrorState = { status: 'error'; message: string }

// A discriminated union: the `status` field tells TypeScript which shape we have.
export type ProductsStatus = IdleState | LoadingState | SuccessState | ErrorState

// One place that reads every state. The `never` check makes the compiler
// shout if we ever add a fifth state and forget to handle it here.
export function describeStatus(status: ProductsStatus): string {
  switch (status.status) {
    case 'idle':
      return 'No products loaded yet.'
    case 'loading':
      return 'Loading products…'
    case 'success':
      return `Loaded ${status.products.length} products.`
    case 'error':
      return `Could not load products: ${status.message}`
    default: {
      const exhaustive: never = status
      return exhaustive
    }
  }
}

// The store's state IS the union. We add a fetchProducts action in Part 7.
export const useProductsStore = create<ProductsStatus>()(() => ({
  status: 'idle',
}))
