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

// arrays.
let marks: number[] = [98, 80, 88, 90];
let items: Array<string> = ['Fruits', 'Vegies', 'Cakes']
    // array methods.
marks.push(99);
console.log(`First element: ${marks[0]}`);
console.log(`First item to buy: ${items[0]}`);
marks[6] = 100;
console.log(marks, "\n");

console.log(`Marks before pop: ${marks}`);
marks.pop();
console.log(`Marks after pop: ${marks} \n`);

console.log(`Marks before shift: ${marks}`);
marks.shift();      // removes first element.
console.log(`Marks after shift: ${marks} \n`);

console.log(`Marks before unshift: ${marks}`);
marks.unshift(77);      // adds element at first position.
console.log(`Marks after unshift: ${marks} \n`);

let part = marks.slice(1, 3);   // gets elements from (start to end - 1).
console.log(`Sliced part: ${part}`);

