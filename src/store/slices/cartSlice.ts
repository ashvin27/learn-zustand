import type { StateCreator } from 'zustand'
import type { CartItem, CartSlice, CartStoreState, StoreMiddlewares } from './types'

// Adds 1 to the item's quantity. Returns false if the item is not in the cart.
// It changes `items` in place, so only call it on an immer draft.
function bumpQuantity(items: CartItem[], id: string): boolean {
  const item = items.find((item) => item.id === id)
  if (!item) {
    return false
  }
  item.quantity += 1
  return true
}

export const createCartSlice: StateCreator<CartStoreState, StoreMiddlewares, [], CartSlice> = (
  set,
) => ({
  items: [],

  addItem: (product) =>
    set(
      (state) => {
        if (!bumpQuantity(state.items, product.id)) {
          state.items.push({ ...product, quantity: 1 })
          // `state` is the whole store, so the cart slice can open the cart.
          state.isCartOpen = true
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

  // Block body on purpose: bumpQuantity returns a boolean, and an immer
  // updater must not change the draft AND return a value.
  increaseQuantity: (id) =>
    set(
      (state) => {
        bumpQuantity(state.items, id)
      },
      undefined,
      'increaseQuantity',
    ),
})
