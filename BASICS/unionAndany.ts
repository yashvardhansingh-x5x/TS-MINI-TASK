// UNION TYPE
let value: number | string;

value = 10;
console.log("Number value:", value);

value = "hello";
console.log("String value:", value);

// FUNCTION
function apiRequest(): string {
  return "data received";
}

console.log(apiRequest());

// BETTER THAN ANY → use unknown
let data: unknown;

data = 10;
console.log("Data:", data);

data = "text";
console.log("Data:", data);

data = true;
console.log("Data:", data);

// OBJECT
const order = {
  id: 1,
  item: "coffee",
};

console.log(order);

//any
// const order2: any = {
//   id: 1,
//   item: "coffee",
// }

// console.log(order2);



// dont use any type