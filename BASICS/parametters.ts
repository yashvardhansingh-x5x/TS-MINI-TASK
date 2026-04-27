function greet(name: string, age?: number): string {
  return age ? `Hello ${name}, age ${age}` : `Hello ${name}`;
}

const add = (a: number, b: number): number => a + b;

// ✅ use them
console.log(greet("Yash", 21));
console.log(add(10, 20));

export {};