function greet(name: string): string {
    return `Hello, ${name}!`;
}

const message: string = "Parimal";

console.log(greet(message));

let username: string = "Parimal";
let isAdult: boolean = true;
let age: number = 23;
const id: symbol = Symbol('description');
console.log(`Name: ${username}`);
console.log(`Adult: ${isAdult}`);
console.log(`Age: ${age}`);
console.log(`Id(symbol): ${String(id)}`);