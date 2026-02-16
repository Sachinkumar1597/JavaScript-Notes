console.log(" Arithmetic Operators");
//    Arithmetic Operators

let productPrice = 1000;
let taxAmount = 180;

console.log(productPrice + taxAmount);
console.log(productPrice - 200);
console.log(productPrice * 2);
console.log(productPrice / 2);
console.log(productPrice % 3);

console.log(" Assignment Operators");
//    Assignment Operators

let walletBalance = 5000;
walletBalance += 1000;
console.log(walletBalance);


walletBalance -= 500;
console.log(walletBalance);

walletBalance *= 2;
console.log(walletBalance);

console.log(" Comparison Operators");
//    Comparison Operators

let enteredPin = 1234; 
let storedPin = '1234';

console.log(enteredPin == storedPin);  
console.log(enteredPin === storedPin);
console.log(enteredPin != 1111);
console.log(enteredPin > 1000);
console.log(enteredPin <= 2000);

console.log(" Logical Operators");
//    Logical Operators
let isLoggedIn = true; 
let hasSubscription = false; 
// true and false || 0 and 1  
console.log(isLoggedIn && hasSubscription);
console.log(isLoggedIn || hasSubscription);
console.log(!isLoggedIn); 

console.log(" Ternary Operators");
//    Ternary Operator

let userAge = 20;
let accessMessage = userAge >= 18 ? "Access Granted": "Access Denied";
console.log(accessMessage);

let marks=70;
const result = (marks > 90)? 'First class' : 'Second class';
console.log(result);


