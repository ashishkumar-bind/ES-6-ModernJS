// Spread Operators Vs Rest Parameters
// Both use the same symbol ...
// but their purpose is completely different
// Feature           Spread Op                     Rest Param
// purpose           Expand values                 Collect values
// Usage              Array,Objects                 Function parameters
// Direction           Breaks point                 combines

// Spread Operator: it spreads(expands) elements of an array. to copy array,merge
// let num1 = [10, 20, 30, 40, 50]
// let num2 = [60, 70, 80, 90, ...num1]
// // copy array
// let res = [...num1]
// console.log(res)
// console.log(num2)

// merge arrays
// let arr1 = [1, 3, 5]
// let arr2 = [2, 4, 6]
// let res = [...arr1, ...arr2]
// console.log(res)

// let nums = [2, 3]
// let newNumbers = [1, ...nums, 4]

// let person = { name: "Alice" }
// let updated = { ...person, age: 25 }
// console.log(updated)

// REST PARAMETERS: it collects multiple values into a single array
// function show(first, ...others) {
//     console.log(first); // 1
//     console.log(others); // [2,3,4]
// }
// show(1, 2, 3, 4)

// function show(...others, first) {
//     console.log(first); // 1
//     console.log(others); // [2,3,4]
// }
// show(1, 2, 3, 4); // SyntaxError: Rest parameter must be last formal parameter

// Merge two arrays using spread operator
// add new property to object using spread
// create a function using rest to find total
// reverse a string using arrow function
