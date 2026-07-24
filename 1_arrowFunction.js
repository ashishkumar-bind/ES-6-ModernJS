// Template Literal: ` ${}`
// let userName = "John Doe"
// console.log(`My name is ${userName}...`)

// ARROW FUNCTION =>
// An arrow function (=>) is a shorter way to write function in JavaScript
// syntax
// (parameters) => {
// return }

// 1. Multiple parameters: ()
// function sum(a, b) {
//     return a + b
// }
// console.log(sum(10, 20))

// let sum = (a, b) => {
//     return a + b
// }
// console.log(sum(30, 40))

// if logic is not more than one line, you can avoid {} return
// let sum = (a, b) => a + b;
// console.log(sum(20, 30))

// multiple lines
// const sum = (a, b) => {
//     let result = a + b;
//     return result;
// }

// 2. Single parameter: you can avoid ()
// let double = a => a * 2;
// console.log(double(10))

// let square = b => b * b;
// console.log(square(4))

// 3. No parameter passed ()
// document.addEventListener("click", () => {
//     alert("Clicked...")
// })

// Imporant
// arrow function do not have their own this, They use parent(lexical) this
// const obj = {
//     name: "Alice",
//     normalFunc: function () {
//         console.log(this.name)
//     }
// }
// obj.normalFunc(); // Alice

// const obj = {
//     name: "Alice",
//     arrowFunc: () => {
//         console.log(this.name)
//     }
// }
// obj.arrowFunc(); // undefined - because arrow function takes this from outside

// Where Arrow function are useful?
// callback, array methods, short function
// When not to use?
// object methods, constructor, when you need your own this

// reverse a string using array methods
