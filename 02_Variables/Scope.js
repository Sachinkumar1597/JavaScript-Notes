console.log("Global Scope Example 1");
var x = 100;
function show() {
    console.log(x);
}
show();

console.log("Global Scope Example 2");
let y = 20;
if (true) {
    console.log(y);
}

console.log("Function Scope Example 1");

function testFunction() {
    var a = 1000;
    console.log(a);
}
// console.log(a);
testFunction();

console.log("Function Scope Example 2");

function Function_Scope() {
    var b = 200;
    if (true) {
        console.log(b);
    }
}
Function_Scope();

console.log("Block Scope Example 1");

if (true) {
    let m = 50;
    const n = 60;
    console.log(m);
    console.log(n);
}

console.log("Block Scope Example 2");

for (let i = 0; i < 5; i++) {
    console.log(i);
}

// console.log(i); error
