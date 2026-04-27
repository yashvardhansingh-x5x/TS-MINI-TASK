const response: unknown = "42";

if (typeof response === "string") {
  const numericLength = response.length;
  console.log(numericLength);
}




// 2. safer JSON parsing
type Book = {
  name: string;
};

const bookString = `{"name": "harry potter"}`;
const parsed: unknown = JSON.parse(bookString);

function isBook(obj: unknown): obj is Book {
  return typeof obj === "object" && obj !== null && "name" in obj;
}

if (isBook(parsed)) {
  console.log(parsed.name);
}


// 3. DOM element usage
const inputElement = document.getElementById("username") as HTMLInputElement;

if (inputElement) {
  console.log(inputElement.value);
}


// 4. unknown usage
const value: unknown = "hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}


// 5. never usage
function throwError(msg: string): never {
  throw new Error(msg);
}

// use it so no unused error
try {
  throwError("Something went wrong");
} catch {
  console.log("Error handled");
}