console.log("var hoisting example");
console.log(a); // undefined
var a = 10;
// console.log(a);

console.log("let hoisting example");
// console.log(b); ReferenceError
let b = 20;

console.log("const hoisting example");
// console.log(c); ReferenceError
const c = 30;

console.log("Function hoisting example");
hello();
function hello() {
    console.log("Hello from function");
}

Student()
function Student() {
    console.log("This is Student function");
}

console.log("Function expression hoisting");
// sayHi();
var sayHi = function () {
    console.log("Hi");
};

// Employee()
let Employee = function () {
    console.log('Hello Employee');
}

