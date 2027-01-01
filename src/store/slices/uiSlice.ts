import type { StateCreator } from 'zustand'
import type { CartStoreState, StoreMiddlewares, UiSlice } from './types'

export const createUiSlice: StateCreator<CartStoreState, StoreMiddlewares, [], UiSlice> = (
  set,
) => ({
  isCartOpen: true,

  toggleCart: () =>
    set(
      (state) => {
        state.isCartOpen = !state.isCartOpen
      },
      undefined,
      'toggleCart',
    ),
})
