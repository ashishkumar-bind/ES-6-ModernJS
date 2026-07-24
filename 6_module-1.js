// Module: ES6
// A module is simply separate javascript file that contains code which can be reused in other files
// type ="module"
// module package - Node package manager(npm)
// main file -> code will be written - export
// Import file
// Old js syntax
// module.export
// require

import { getTotal } from "./6_module-2.js"

// import greet, { add, getTotal, login, logout, PI, square, sub } from "./6_module-2.js";
// import { sub } from "./6_module-2.js";

// New
// export
// import


// console.log("Add: ", add(30, 40))
// console.log("Subtract: " + sub(50, 10))

// console.log(greet("Students"))

// console.log("Login: ", login("admin", "123"))
// logout()

// console.log(PI)
// console.log(square(4))

// const marks = [80, 90, 70]
const total = getTotal([80, 70, 60, 90])
console.log(total);
// const avg = getAverage(marks)
// const grade = getGrade(avg)
// console.log(total, avg, grade)