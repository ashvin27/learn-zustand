import { CartSummary } from './components/CartSummary'
import { ProductList } from './components/ProductList'

function App() {
  return (
    <main>
      <h1>My Cart</h1>
      <ProductList />
      <CartSummary />
    </main>
  )
}

export default App
