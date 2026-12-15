import { CartBadge } from './components/CartBadge'
import { CartSummary } from './components/CartSummary'
import { ProductList } from './components/ProductList'

function App() {
  return (
    <main>
      <h1>My Cart</h1>
      <CartBadge />
      <ProductList />
      <CartSummary />
    </main>
  )
}

export default App
