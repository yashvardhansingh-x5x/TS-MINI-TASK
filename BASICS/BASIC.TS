// Tuples (basic)
type UserTuple = [string, number];
type ResponseTuple = [number, string];

// Data (use arrays instead of repeating variables)
const users: UserTuple[] = [
  ["Yash", 21],
  ["John", 25],
];

const responses: ResponseTuple[] = [
  [200, "OK"],
  [404, "Not Found"],
];

// Use data
users.forEach(user => console.log("User:", user));
responses.forEach(res => console.log("Response:", res));

// Function
function greet(name: string): string {
  return `Hello ${name}`;
}

console.log(greet("John"));
console.log(greet("Jane"));

// Enum
enum Status {
  Pending = "PENDING",
  Success = "SUCCESS",
  Failed = "FAILED",
}

const current: Status = Status.Success;
console.log("Status:", current);

// Readonly tuples (advanced)
const readonlyUser: readonly [string, number] = ["Yash", 21];
const readonlyResponse: readonly [number, string] = [200, "OK"];

console.log(readonlyUser, readonlyResponse);

// Module scope fix
export {};