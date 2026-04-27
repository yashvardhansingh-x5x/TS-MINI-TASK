type Drink = "beer" | "water";

const bottle1: Drink = Math.random() > 0.5 ? "beer" : "water";
const bottle2 = Math.random() > 0.5 ? "beer" : "water";
const drink = "beer" as const;

console.log(bottle1, bottle2, drink); // ✅ now used