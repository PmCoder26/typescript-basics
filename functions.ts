// Optional Parameters.
function introduce(name: string, city?: string) {
    if(city) {      // similar to 'city == null'
        console.log(`${name} is from ${city}`);
    } else {
        console.log(`${name}'s city is unknown`);
    }
    console.log();
}

introduce('Tony');
introduce('Parimal', 'Pune');

// Default Parameters.
function welcome(name: string = 'Guest') {
    console.log(`Welcome ${name}`);
}

welcome();
welcome('Parimal');
console.log();

// Rest Parameters.
function calculateTotal(...numbers: number[]): number {
    let total: number = 0;

    for(const num of numbers) {
        total += num;
    }

    return total;
}

console.log(`Sum of 10, 20, 30, 40 is: ${calculateTotal(10, 20, 30, 40)} \n`);

// Function Expression.
const multiply = function(a: number, b: number): number {
    return a * b;
}

console.log(`Multiplication of 45 and 78 is: ${multiply(45, 78)} \n`);

// Arrow Function.
const divide = (a: number, b: number): number => a / b; // use '{}' for multiple line of function body and 'return' keyword.

console.log(`Division of 10 by 2 is: ${divide(10, 2)}\n`);

// Callback Function.
function process(callback: () => void) {
    console.log('Processing...');
    callback();
}

process(() => {
    console.log('Callback executed. \n');
})

// Function Type.
let operation: (a: number, b: number) => number;

operation = divide;
console.log(`When operation is division for 10,5: ${operation(10, 5)}`);

operation = multiply;
console.log(`When operation is multiplication for 10,5: ${operation(10, 5)} \n`);

// Higher-Order Function.
function calculate(
    a: number,
    b: number,
    operation: (x: number, y: number) => number
): number {
    return operation(a, b);
}

console.log(`Multiplication usign higher-order function is: ${calculate(100, 12, multiply)} \n`);

// Generic Function.
function genericMethod<T>(value: T): T {
    return value;
}

console.log(`Number type: ${genericMethod<number>(200)}`);
console.log(`String type: ${genericMethod<string>('Parimal')}`);