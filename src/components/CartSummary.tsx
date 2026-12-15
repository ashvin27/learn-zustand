import { useShallow } from 'zustand/react/shallow'
import { useCartStore } from '../store/cartStore'

export function CartSummary() {
  const { items, isCartOpen, toggleCart, removeItem, increaseQuantity } = useCartStore(
    useShallow((state) => ({
      items: state.items,
      isCartOpen: state.isCartOpen,
      toggleCart: state.toggleCart,
      removeItem: state.removeItem,
      increaseQuantity: state.increaseQuantity,
    })),
  )

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section>
      <h2>Cart</h2>
      <button type="button" onClick={toggleCart}>
        {isCartOpen ? 'Hide items' : 'Show items'}
      </button>
      {isCartOpen &&
        (items.length === 0 ? (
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
        ))}
      <p>
        Items: {count} · Total: ${total.toFixed(2)}
      </p>
    </section>
  )
}
