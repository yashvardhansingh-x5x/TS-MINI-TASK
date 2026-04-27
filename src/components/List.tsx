import type { Product } from "../types"
import { Card } from "./Card"

interface ListProps {
  products: Product[]
}

function List({ products }: ListProps) {
  return (
    <div>
      {products.map(p => (
        <Card
          key={p.id}
          name={p.name}
          price={p.price}
          isS={p.id % 2 === 0}
        />
      ))}
    </div>
  )
}

export default List