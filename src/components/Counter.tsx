import { useState } from "react";
export function Counter() {
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <p>Cups order:{count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
    </div>
  );
}