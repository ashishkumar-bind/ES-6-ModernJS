// Destructuring in JavaScript(ES6): array & object
// Destructuring means extracting values from array or objects and store them into variables easily..
// use when you're working with module(react)
// let user = {
//     username: "John Doe"
// }
// console.log(username)
// let nums = [1, 2, 3, 4]

// array destructuring:
// let book = ["ES6", 500, 1500, ["Js Publication", 2015]]
// let [book_title, price, pages, [publicationName, publicationYear]] = book;
// console.log(book_title, publicationName)

// skip values
// let arr = [1, 2, 3]
// let [a, , c] = arr;
// let [a] = arr;
// let [, , c] = arr
// console.log(c)

// let book = ["ES6", 500, 1500, ["Js Publication", 2015]]
// let [bookName, ...rest] = book;
// console.log(rest)

// Swap variables:
// let x = 1;
// let y = 2;
// [x, y] = [y, x]
// console.log(x, y)

// Object destructuring
let book = {
    bookTitle: "Advanced JavaScript",
    pages: 2500,
    price: 800,
    publication: {
        name: "JS Publication",
        year: 2015
    }
}
// let { bookTitle, pages, price, publication: { name, year } } = book;
// console.log(bookTitle, name)
// renaming variablee
let { bookTitle: bookName, pages: bookPages, price, publication: { name, year } } = book;
console.log(bookPages)




