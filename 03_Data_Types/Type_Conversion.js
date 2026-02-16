/*
Implicit type conversion example:
JavaScript converts number to string during addition
*/
let orderId = 101;
let orderMessage = "Order ID: " + orderId;
// String + number => String
console.log(orderMessage); // Order ID: 101
// console.log(typeof(orderMessage));

// 1 + 1 = 2
// '1' + 1 = 11
// 'Hello' + 1 = Hello1
// 'Hello' - 1 = NAN


/*
Implicit conversion in arithmetic operation:
JavaScript converts string numbers to actual numbers
*/
let itemPrice = "1000";
let tax = 180;
let product_price = itemPrice - tax // string - number = number
console.log(product_price);
// console.log(typeof(product_price));

/*
Explicit type conversion using Number():
Used to convert user input to number
*/
let enteredAmount = "500";
let walletBalance = Number(enteredAmount) + 1000;
console.log(walletBalance);

let marks = 65
let num_marks = String(marks)
console.log(typeof (marks));
console.log(typeof (num_marks));

/*
Explicit type conversion using String():
Used to display numeric data as text
*/
let invoiceNumber = 4567;
let invoiceText = String(invoiceNumber);
console.log(invoiceText);

/*
Explicit type conversion using Boolean():
Used to check presence of data
*/
let userEmail = "";
let isEmailProvided = Boolean(userEmail);
console.log(isEmailProvided);

/*
parseInt example:
Used to convert string to integer
*/
let quantity = "5 items";
console.log(parseInt(quantity));

/*
parseFloat example:
Used to convert string to decimal number
*/
let productRating = "4.5 stars";
console.log(parseFloat(productRating));

