// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import { useCartStore } from './cartStore'

const keyboard = { id: 'p1', name: 'Keyboard', price: 49.99 }
const mouse = { id: 'p2', name: 'Mouse', price: 19.99 }

describe('cartStore slices', () => {
  // The store is a module-level singleton: every test shares it.
  // Replace (true) its whole state with the creation-time state before each test.
  beforeEach(() => {
    useCartStore.setState(useCartStore.getInitialState(), true)
  })

  it('increaseQuantity adds 1 to an item in the cart', () => {
    useCartStore.getState().addItem(keyboard)
    useCartStore.getState().increaseQuantity(keyboard.id)

    expect(useCartStore.getState().items).toEqual([{ ...keyboard, quantity: 2 }])
  })

  // Guards the Part 6 mistake: a no-brace updater returns bumpQuantity's `false`
  // for a missing id, and immer + zustand then replace the whole store with `false`.
  it('increaseQuantity with a missing id leaves the store unchanged', () => {
    useCartStore.getState().addItem(keyboard)
    const before = useCartStore.getState()

    useCartStore.getState().increaseQuantity('not-in-cart')

    expect(useCartStore.getState()).toBe(before)
  })

  it('addItem of a new product opens the cart (cart slice writes a UI field)', () => {
    useCartStore.getState().addItem(keyboard)
    useCartStore.getState().toggleCart()
    expect(useCartStore.getState().isCartOpen).toBe(false)

    useCartStore.getState().addItem(mouse)

    expect(useCartStore.getState().isCartOpen).toBe(true)
  })

  it('addItem of a product already in the cart does not reopen it', () => {
    useCartStore.getState().addItem(keyboard)
    useCartStore.getState().toggleCart()

    useCartStore.getState().addItem(keyboard)

    expect(useCartStore.getState().isCartOpen).toBe(false)
    expect(useCartStore.getState().items[0].quantity).toBe(2)
  })
})
