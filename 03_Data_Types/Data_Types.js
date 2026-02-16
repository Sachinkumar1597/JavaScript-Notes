/*
Number data type example:
Used to store product price and user age
*/
let productPrice = 1500;
let userAge = 25;
console.log(productPrice);
console.log(userAge);

// console.log(typeof(productPrice));

/*
String data type example:
Used to store user name and email
*/
let userName = "Sachin";
let userEmail = "sachin@gmail.com";
console.log(userName);
console.log(userEmail);
// console.log(typeof(userEmail));

/*
Boolean data type example:
Used to track login and payment status
*/
let isLoggedIn = true;
let isPaymentDone = false;
console.log(isLoggedIn);
console.log(isPaymentDone);

/*
Undefined data type example:
Variable declared but value not assigned yet
*/
let deliveryDate;
console.log(deliveryDate);

/*
Null data type example:
Used when value is intentionally empty
*/
let cancelledOrder = null;
console.log(cancelledOrder);

/*
Object data type example:
Used to store user profile information
*/
let userProfile = {
    name: "Sachin",
    role: "Admin",
    isActive: true
};
console.log(userProfile);

/*
Array data type example:
Used to store list of products in cart
*/
let cartItems = ["Laptop", "Mouse", "Keyboard"];
console.log(cartItems);

/*
Function data type example:
Used to calculate total price
*/
function calculateTotal(price, tax) {
    return price + tax;
}
console.log(calculateTotal(1000, 180));

/*
typeof operator example:
Used to check the data type of values
*/
console.log(typeof productPrice);
console.log(typeof userName);
console.log(typeof isLoggedIn);
console.log(typeof userProfile);
console.log(typeof cartItems);
