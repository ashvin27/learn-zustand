import { CartBadge } from './components/CartBadge'
import { CartSummary } from './components/CartSummary'
import { ProductList } from './components/ProductList'
import { ProductsStatus } from './components/ProductsStatus'
import { useCartStore } from './store/cartStore'

function App() {
  const hasHydrated = useCartStore((state) => state.hasHydrated)

  // Wait for persist to read localStorage, so we never flash an empty cart.
  if (!hasHydrated) {
    return <p>Loading your cart…</p>
  }

  return (
    <main>
      <h1>My Cart</h1>
      <CartBadge />
      <ProductList />
      <CartSummary />
      <ProductsStatus />
    </main>
  )
}

export default App
