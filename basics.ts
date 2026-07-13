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
console.log(`Sliced part: ${part} \n`);

console.log('Array elements(marks) using forEach loop');
marks.forEach( mark => {
    console.log(mark);
});
console.log();

    // Mixed arrays(Union Types)
// A mixed array in TypeScript allows elements of multiple specified types by using
// the union (|) operator. Each element can be any one of the allowed types.
let values: (string | number)[] = [1, 'Parimal', 2, 'Rohit', 'Hemant', 3, 4, 5];
console.log(`Mixed arrays with string and number types: ${values} \n`);

    // Arrays of Objects
// type is a TypeScript keyword used to create a type alias.
// A type alias gives a custom name to a type, making your code easier to read, reuse, and maintain.
type Student = {
    name: string;
    age: number;
};

let students: Student[] = [
    {name: 'Tony', age: 32},
    {name: 'Rohit', age: 23}
];

console.log('Students are as follows!');
students.forEach( student => {
    console.log(`\tName: ${student.name}, Age: ${student.age}`);
});
console.log();

    // Array Destructuring.
const heights = [10, 20, 30, 40];
const [h1, h2, h3, h4] = heights;
console.log('Destructured heithts are as follows!')
console.log(`\tH1 -> ${h1}, H2 -> ${h2}, H3 -> ${h3}, H4 -> ${h4} \n`);

    // Spread Operator.
const arr1: number[] = [1, 2, 3, 4, 5];
const arr2: number[] = [6, 7, 8, 9, 10];

const arr3: number[] = [...arr1, ...arr2];
console.log(`Combined array using Spread Operator is: ${arr3} \n₹`);

    // Readonly Array.
const numbers: readonly number[] = [1, 2, 3, 4, 5];
// numbers.push(1);     throws error.