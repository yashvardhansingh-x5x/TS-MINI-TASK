import './App.css'
import { Card } from './components/Card'
import { Cardn } from './components/Cardn'
import { Counter } from './components/Counter'
import List from './components/List'
import { OrderForm } from './components/OrderForm'
import type { Product } from './types'

const menu: Product[] = [
  { id: 1, name: "Phone", price: 20000 },
  { id: 2, name: "Laptop", price: 50000 },
  { id: 3, name: "Tablet", price: 30000 },
  { id: 4, name: "Headphones", price: 10000 },
]

function App() {
  return (
    <>
      <h1>Hello</h1>

      <Card name="headphones" price={5000} />
      <Card name="phones" price={8000} isS />

      <Counter />
      <List products={menu} />
      <Cardn title="headphones" footer={<button>Buy</button>} />

      <OrderForm onSubmit={(order) => console.log(order.name, order.Quantity)} />
    </>
  )
}

export default App