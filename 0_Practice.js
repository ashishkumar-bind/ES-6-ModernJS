
// Merge two arrays using spread operator
// let num1 = [20, 30, 40]
// let num2 = [50, 60, 70]
// let res = [...num1, ...num2]
// console.log(res);

// add new property to object using spread
// let obj = {name: "Ashish", age: 25}
// let update = {...obj, city: "Delhi"}
// console.log(update);

// create a function using rest to find total
const findTotal = (a, b, ...rest) => {
  return a + b + rest.reduce((sum, num) => sum + num, 0);
};

console.log(findTotal(10, 20, 30, 40)); // 100

// reverse a string using arrow function
// const reverseString = str => {
//   let reversed = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
//   }
//   return reversed;
// };

// console.log(reverseString("hello")); // "olleh"