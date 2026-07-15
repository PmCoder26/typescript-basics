// Interface.
interface Address {
    city: string;
    state: string;
    country: string;
}

interface Student {
    readonly id: number;
    name: string;
    age: number;
    course?: string;

    address: Address;

    greet(): void;
}

// Object Implementing Interface.
const student: Student = {
    id: 101,
    name: 'Tony',
    age: 22,
    course: 'Computer Engineering',

    address: {
        city: 'Pune',
        state: 'Maharashtra',
        country: 'India'
    },

    greet() {
        console.log(`Hello, I am ${this.name} from ${this.address.city} \n`);
    }
};

student.greet();

// Interface for Functions.
interface Calculator {
    (a: number, b: number): number;    
}

const add: Calculator = (a, b) => a + b;
console.log(`Addition of 10 and 20 is: ${add(10, 20)} \n`);

// Interface Extension.
interface Person {
    name: string;
    age: number;
}

interface Employee extends Person {
    readonly employeeId: number;
    department: string;
}

const employee: Employee = {
    name: 'Parimal',
    age: 23,
    employeeId: 102,
    department: 'Software'
};

console.log('Employee Info: ', employee, '\n');

// Multiple Interface Inheritance.
interface Developer {
    language: string;
}

interface Manager {
    teamSize: number;
}

interface TechLead extends Developer, Manager {
    name: string;
}

const lead: TechLead = {
    name: 'Rahul',
    language: 'TypeScript',
    teamSize: 8
};

console.log('Tech Lead Info: ', lead, '\n');

// Interface with Class.
interface Animal {
    name: string;
    makeSound(): void;
}

class Dog implements Animal {
    constructor(public name: string) {
        this.name = name
    }

    makeSound(): void {
        console.log('Bark Bark \n');
    }
}

const dog: Animal = new Dog('Bruno');
console.log(`My dog is: ${dog.name}`);
dog.makeSound();

// Interface Merging.
interface Car {
    brand: string;
}

interface Car {
    model: string;
}

const car: Car = {
    brand: 'Toyota',
    model: 'Fortuner'
};

console.log('Car Info: ', car, '\n');