import { CartBadge } from './components/CartBadge'
import { CartSummary } from './components/CartSummary'
import { ProductList } from './components/ProductList'
import { ProductsStatus } from './components/ProductsStatus'

function App() {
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
