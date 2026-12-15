import { useCartStore } from '../store/cartStore'

export function CartBadge() {
  const count = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  )

  return <p>Items in cart: {count}</p>
}
