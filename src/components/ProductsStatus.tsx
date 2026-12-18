import { PRODUCTS } from '../data/products'
import { describeLoad, useProductsStore, type ProductsLoad } from '../store/productsStore'

// Demo only: every state, in order. Part 7 replaces this with a real fetch.
const DEMO_STATES: ProductsLoad[] = [
  { status: 'idle' },
  { status: 'loading' },
  { status: 'success', products: PRODUCTS },
  { status: 'error', message: 'Network down' },
]

function nextState(current: ProductsLoad): ProductsLoad {
  const i = DEMO_STATES.findIndex((s) => s.status === current.status)
  return DEMO_STATES[(i + 1) % DEMO_STATES.length]
}

export function ProductsStatus() {
  const load = useProductsStore((state) => state.load)

  return (
    <p>
      Products: {describeLoad(load)}{' '}
      <button onClick={() => useProductsStore.setState({ load: nextState(load) })}>Next state</button>
    </p>
  )
}
