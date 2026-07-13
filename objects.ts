// Type Alias.
type Address = {
    city: string;
    state: string;
    country: string;
};

type Student = {
    readonly id: number;
    name: string;
    age: number;
    course?: string;
    address: Address;

    greet(): void;
};

// Object Creation.
const student: Student = {
    id: 101,
    name: 'Parimal',
    age: 21,
    course: 'Computer Engineering',
    address: {
        city: 'Pune',
        state: 'Maharashtra',
        country: 'India'
    },

    greet() {
        console.log(`Hello, I am ${this.name} from ${this.address.country}`)
    }
};

// Accessing Properties.
console.log('Student details are as follows!');
console.log('\t', student.name);
console.log('\t', student.age);
console.log('\t', student.address.city, '\n');

// Calling Object Method.
student.greet();

// Updating Properties.
student.name = 'Rohit';
student.age = 23;

console.log(`Updated Student details: ${student} \n`);

// Object Destructuring.
const {name, age, address} = student;
console.log('Destructured student object details are as follows!');
console.log(`\t${name}`);
console.log(`\t${age}`);
console.log(`\t${address.state} \n`);

// Object Spred Operator.
const updatedStudent = {
    ...student,
    age: 30,
    course: 'Bio Technology'
}
console.log(`Updated student is as follows!`);
console.log(`\tName: ${updatedStudent.name}`);
console.log(`\tAge: ${updatedStudent.age}`);
console.log(`\tCourse: ${updatedStudent.course} \n`);

// Returning Object from Function.
function createStudent(): Student {
    return {
        id: 100,
        name: 'Ram',
        age: 19,

        address: {
            city: 'Sangamner',
            state: 'Maharashtra',
            country: 'India'
        },

        greet() {
            console.log(`Hello I am ${this.name}`);
        }
    };
}

console.log(`New created student is: ${createStudent().name}`);