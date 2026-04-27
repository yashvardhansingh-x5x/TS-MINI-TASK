// 1. typeof narrowing
function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `making ${kind} chai`;
  } else {
    return `chai with order no. ${kind}`;
  }
}


// 2. truthy narrowing
function serveChai(msg?: string) {
  if (msg) {
    return `serving ${msg}`;
  }
  return `serving chai`;
}


// 3. literal + typeof narrowing
function orderChai(size: "small" | "medium" | "large" | number) {
  if (typeof size === "number") {
    return `bulk order of ${size} chai`;
  } else {
    return `order for ${size} chai`;
  }
}


// 4. classes
class KulhadChai {
  serve() {
    return "serving kulhad chai";
  }
}

class CuttingChai {
  serve() {
    return "serving cutting chai";
  }
}


// 5. instanceof narrowing
function serve(chai: KulhadChai | CuttingChai) {
  if (chai instanceof KulhadChai) {
    return chai.serve();
  } else {
    // automatically narrowed to CuttingChai
    return chai.serve();
  }
}


// 6. discriminated union (BEST narrowing pattern)
type Chai =
  | { type: "kulhad"; sugar: number }
  | { type: "cutting"; sugar: number };

function processChai(obj: Chai) {
  if (obj.type === "kulhad") {
    // narrowed to kulhad type
    return `Kulhad chai with sugar ${obj.sugar}`;
  } else {
    // narrowed to cutting type
    return `Cutting chai with sugar ${obj.sugar}`;
  }
}


// 7. custom type guard narrowing
function isChai(obj: unknown): obj is Chai {
  return (
    typeof obj === "object" &&
    obj !== null &&
    "type" in obj &&
    "sugar" in obj
  );
}

function handleChai(obj: unknown) {
  if (isChai(obj)) {
    // narrowed to Chai
    return `Valid chai: ${obj.type}`;
  }
  return "Invalid chai";
}



console.log(getChai("masala"));
console.log(getChai(101));

console.log(serveChai("ginger chai"));
console.log(serveChai());

console.log(orderChai("small"));
console.log(orderChai(5));

const kulhad = new KulhadChai();
const cutting = new CuttingChai();

console.log(serve(kulhad));
console.log(serve(cutting));

console.log(processChai({ type: "kulhad", sugar: 2 }));

console.log(handleChai({ type: "cutting", sugar: 1 }));
console.log(handleChai("random"));