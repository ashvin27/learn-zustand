export interface Product {
  id: string
  name: string
  price: number
}

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Keyboard', price: 49.99 },
  { id: 'p2', name: 'Mouse', price: 19.99 },
  { id: 'p3', name: 'Monitor', price: 199.99 },
]
