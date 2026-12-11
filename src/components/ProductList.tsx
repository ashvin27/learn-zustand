import { PRODUCTS } from '../data/products'
import { useCartStore } from '../store/cartStore'

export function ProductList() {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <section>
      <h2>Products</h2>
      <ul>
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            {product.name}: ${product.price.toFixed(2)}{' '}
            <button type="button" onClick={() => addItem(product)}>
              Add to cart
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
