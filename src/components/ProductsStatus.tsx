import { describeStatus, useProductsStore } from '../store/productsStore'

export function ProductsStatus() {
  // This component shows the whole status, so it reads the whole state.
  const status = useProductsStore((state) => state)

  return <p>Products: {describeStatus(status)}</p>
}
