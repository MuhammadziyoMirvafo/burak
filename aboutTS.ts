// Compiled Language: Java, GoLang, C, C++, C#, Rust  => Compiling & Running

// Interpreted Language: NodeJS, Python, PHP, Ruby    => Running


// Error Type     // shu qatorda xato bo'lsa  > compiled run qilmaydi, oldindan biladi. / interpreted run qiladi. muammo chiqadi.

////////////////////////////////////////////////////////


// TS types: 
/*  Name	    Description
string	    Represent text data.
number 	    Represent numeric values.
boolean	    Have true and false values.
null	    Have one value: null.
undefined	Have one value: undefined. It is the default value of an uninitialized variable.
symbol	    Represent a unique constant value.
*/

// PRACTICE:

let box: string;
box = "hello";
// box = 100;       // error beradi. 

// ham number ham string berish kerak bo'lsa:
let stage: number | string = "hello";     // " | "  bu belgi > yoki
stage = 100;


// // CLASS IN TYPESCRIPT

// class Person {
//     ssn: string;
//     firstName: string;
//     lastName: string;

//     constructor(ssn: string, firstName: string, lastName: string) {
//         this.ssn = ssn;
//         this.firstName = firstName;
//         this.lastName = lastName;
//     }

//     getFullName(): string {
//         return `${this.firstName} ${this.lastName}`;
//     }
// }

// const per1 = new Person("nimadir", "Adam", "Mirvafo")
// console.log("per1:", per1)


// OBJECT

let employee: {
    firstName: string;
    lastName: string;
    age: number;
    jobTitle: string;
};

employee = {
    firstName: 'John',
    lastName: 'Doe',
    age: 25,
    jobTitle: 'Web Developer'
};

// Or you can combine both syntaxes in the same statement like this:

let employee2: {
    firstName: string;
    lastName: string;
    age: number;
    jobTitle: string;
} = {
    firstName: 'John',
    lastName: 'Doe',
    age: 25,
    jobTitle: 'Web Developer'
};

// INTERFACE:  (OBJECT)          // bu interface usulida object qurish, Ustoz shu uslni tavsita qildi.

// person o'zgaruvchisi Person interfeysida belgilangan qoidalarga mos keladigan obyektni saqlashi kerak.

interface Person {
    readonly ssn: string;
    firstName: string;
    lastName: string;
}

// mantiq: person nomli o'zgaruvchi yarat. Uning type'i Person bo'lsin."
let person: Person;
person = {
    ssn: '171-28-0926',
    firstName: 'John',
    lastName: 'Doe',
};

// ARRAY

let skills: string[];
skills = ['Problem Sovling', 'Software Design', 'Programming'];
// OR 
let skillar: string[] = ["sleep well", "trilingual"]


let numbers: number[] = [10, 20, 30];

let names: string[] = ['John', 'Ali', 'David'];

let isActive: boolean[] = [true, false, true];


// FUNCTION:

function add(a: number, b: number): number {
    return a + b;
}

// parametrdan keyin "number" yozsa ham yozmasa ham bo'ladi. bu return number bo'ladi degani. 
function calculate(a: number, b: number) {
    return a + b;
}

