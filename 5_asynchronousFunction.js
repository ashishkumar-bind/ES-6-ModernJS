// Promise: A promise is an Object that represent the future result of an asynchronous operation
// it tells
// i will give you result later -> success/failure
// Promise has 3 state
// i. Pending
// ii. Resolve - data successfully fetched
// iii. Reject - error

// Real life Example:
// Ordering food:
// Pending
// Food delivery - resolve
// Order canceled - Reject

// Async-await - top of promise, modern promise

// Syntax pf promise
// const promise = new Promise((resolve, reject) => {
//     let success = true;
//     if(success){
//         resolve("Task completed")
//     } else{
//         reject("Task failed")
//     }
// })
// consuming promise
// promise
//   .then(res => console.log(res)) // success
//   .catch(rej => console.log(err)) // error
//   .finally(console.log("Done"))

// Exa-2. 
// const dataPromise = new Promise((res) => {
//     setTimeout(() => {
//         res("Data fetched")
//     }, 2000)
// })
// dataPromise.then(res => console.log(res))

// What is JSON
// JavaSCript Object Notation
// It is a data format used to send data between server <-> client
// db.json
// {
//     "name" : "John",
//         "age" : 26
// }

// what is fetch()
// fetch is a built-in browser API used to make HTTP request
// used to call API,servers,Database(Via backend)

// send request
// receive response
// Convert response -> JSON
// use data

// API ENDPOINTS
// const url = "https://fakestoreapi.com/users";

// const fetchData = () => {
//     return new Promise((resolve, reject) => {
//         // passing endpoint into fetch()
//         fetch(url)

//             // when fetch gets response -> it is not actual data
//             // it is a readable stream
//             // so we convert it to json

//             // convert response -> json directly
//             .then(response => response.json())
//             // resolve data
//             .then(data => resolve(data))
//             // catch network/parsing error
//             .catch(error => reject(error))
//     })
// }
// fetchData()
//     .then(data => console.log("User Data: ", data))
//     .catch(err => console.log("There has been a problem with fetch operation: ", err))

// async-await

console.log("I will execture first")
async function fetchData() {
    try {
        const response = await fetch("https://fakestoreapi.com/users")
        const data = await response.json()
        console.log(data)
    }
    catch (err) {
        console.log("Error: ", err)
    }
}
fetchData()
console.log("I will execute before data fetching")



  