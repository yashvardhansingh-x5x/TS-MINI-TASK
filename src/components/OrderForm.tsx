import React, { useState } from 'react';

interface OrderFormProps {
  onSubmit(order: { name: string; Quantity: number }): void;
}

export function OrderForm({ onSubmit }: OrderFormProps) {
  const [name, setName] = useState<string>('Masala');
  const [Quantity, setquantity] = useState<number>(2);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    onSubmit({ name, Quantity });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Name</label>
      <input
        value={name}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setName(e.target.value)
        }
      />

      <label>Quantity</label>
      <input
        type="number"
        value={Quantity}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setquantity(Number(e.target.value) || 0)
        }
      />

      <button type="submit">Order</button>
    </form>
  );
}