// Export

// export const add = (a, b) => a + b;
// export const sub = (a, b) => a - b;
// export const mul = (a, b) => a * b;
// export const div = (a, b) => a / b;

// export default function greet(name) {
//     return `Hello ${name}`
// }

// export const login = (user, pass) => {
//     return user === "admin" && pass === "1234"
// }
// export const logout = () => {
//     console.log("Logged out")
// }

// export const PI = 3.14;

// export const square = n => n * n;


// Student result module
// Export:
// getTotal, getAverage, getGrade
// Import and calculate result
// const marks = [80,90,70]


export const getTotal = (marks) => {
    marks.reduce((sum, val) => sum + val, 0)
}

// avg - / marks.length
// export const getAverage = (marks) => {
//     marks.length ? getTotal(marks) / marks.length : 0;
// }

// export const getGrade = (avg) => {
//     if (avg >= 90) return "A+"
//     if (avg >= 75) return "A"
//     if (avg >= 60) return "B"
//     if (avg >= 40) return "C"
//     return "Fail"
// } 
