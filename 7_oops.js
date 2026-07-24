// What is OOP?
// Object Oriented Programming
// It is a programming paradigm where code is structured using:
// Objects
// Class
// Data + Behaviour together

// What is class:
// A class is a blueprint(template) used to create object
// Properties(variables)
// Methods(function) - function declaration/ static function(We can call static function using class)
// constructor - define object's properties

// class Student {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
//     study() {
//         console.log(this.name + " is studying")
//     }
// }
// const s1 = new Student("Alice", 15)
// const s2 = new Student("John", 18)
// console.log(s1, s2)

// class -> keyword to create class
// constructor -> auto runs when object created, generally used to define object's properties
// this -> refers to current object
// properties -> name,age
// method -> study()

// class Employee {
//     constructor(name, salary) {
//         this.name = name;
//         this.salary = salary;
//     }
//     getDetails() {
//         return `${this.name} earns ${this.salary}`
//     }
//     static sayHello() {
//         console.log("Hello Employees")
//     }
// }
// const emp1 = new Employee("John", 50000)
// const emp2 = new Employee("Alice", 70000)
// console.log(emp1.getDetails())
// console.log(emp2.getDetails())
// Employee.sayHello()

// Pillars of OOPs:
// There are 4 main concepts:
// Encapsulation
// Inheritance
// Polymorphism
// Abstraction

// Encapsulation: Binding data + method together and restricting direct access. #

// class BankAccount {
//     #balance = 0; // private

//     deposite(amount) {
//         this.#balance += amount
//     }
//     getBalance() {
//         return this.#balance;
//     }
// }
// const acc = new BankAccount()
// acc.deposite(1000)
// console.log(acc.getBalance())

// Inheritance: Once class acquires properties/methods of another

// class Employee {
//     constructor(name) {
//         this.name = name
//     }
//     work() {
//         console.log(this.name + " is working")
//     }
// }
// class Developer extends Employee {
//     code() {
//         console.log(this.name + " is coding")
//     }
// }
// const dev = new Developer("Alice")
// dev.work()
// dev.code()

// Polymorphism: Same method + different behaviour
// class Payment {
//     pay() {
//         console.log("payment done")
//     }
// }
// class UPI extends Payment {
//     pay() {
//         console.log("Paid via UPI")
//     }
// }
// class Card extends Payment {
//     pay() {
//         console.log("Paid via Card")
//     }
// }
// new UPI().pay()
// new Card().pay()

// Abstraction: Hinding internal logic, showing only functionality
class CabService {
    bookRide() {
        this.#findDriver();
        console.log("Ride booked")
    }
    #findDriver() {
        console.log("Driver assigned")
    }
}
const cab = new CabService()
cab.bookRide()
// user doesn't see driver algorithm