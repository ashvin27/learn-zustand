import { useCartStore } from '../store/cartStore'

export function CartSummary() {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const increaseQuantity = useCartStore((state) => state.increaseQuantity)

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section>
      <h2>Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.name} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}{' '}
              <button type="button" onClick={() => increaseQuantity(item.id)}>
                +
              </button>{' '}
              <button type="button" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <p>
        Items: {count} · Total: ${total.toFixed(2)}
      </p>
    </section>
  )
}
