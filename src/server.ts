console.log("BRR: STARTED")

import moment from "moment";
const currentTime = moment().format("YYYY MM DD");
console.log(currentTime);

const person: string = "Adam";
const age: number = 25;

console.log(`My name is ${person} and I'm ${age}`);


// ARCHITECTURAL PATTERN: MVC, DI, MVP
// MVC > Module View Controller
// DI > Dependency injection
// MVP > Module View Presenter

// DESIGN PATTERN: Middleware, Decotar
// Middleware > 