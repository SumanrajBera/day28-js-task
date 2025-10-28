console.log("Connected!")

var a = "Harsh";
let b = "Sheryians";
const c = "School";

a = "updated";
b = "updated";
// c = "updated"; // Can't do this as it is a constant 

{
    let variable = "Hello";
}

// console.log(variable); // Can't do this because let is block scoped


let name = "Sumanraj", age = 23, city = "Mumbai";
console.group() // For grouping logs
console.log(name); 
console.log(age);
console.log(city);
console.groupEnd() // Marks the end of group

// let userName = prompt("Enter your name:");
// console.log(userName);
// console.log(typeof userName);

// let userAge = prompt("Enter your age:");
// console.log(userAge+5); // It will be a string concatentation as whatever input we take in prompt is in string.


let msg = "I love Sheryians"
console.log(msg.slice(2,6)) // Output -> love
console.log(msg.split(" "))
console.log(msg.replace("love", "study at"))
console.log(msg.includes("love"))