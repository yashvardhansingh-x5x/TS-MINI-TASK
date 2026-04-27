const nums: number[] = [1, 2, 3];
const names: string[] = ["A", "B", "C"];

type Product = {
  name: string;
  price: number;
};

const products: Product[] = [
  { name: "Phone", price: 20000 },
  { name: "Laptop", price: 50000 },
];

// ✅ use variables
console.log(nums, names);
products.forEach(p => console.log(p.name));

export {};
