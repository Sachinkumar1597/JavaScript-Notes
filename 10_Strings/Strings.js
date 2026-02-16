/*
String creation examples:
Used to store user information
*/
let userName = "Sachin";
let userCity = 'Bangalore';
let welcomeMessage = `Welcome to the platform`;

console.log(userName);
console.log(userCity);
console.log(welcomeMessage);

/*
String length example:
Used to validate username length
*/
console.log(userName.length);

/*
String immutability example:
Original string does not change
*/
let originalMessage = "Hello";
let updatedMessage = originalMessage.toUpperCase();

console.log(originalMessage);
console.log(updatedMessage);

/*
toUpperCase and toLowerCase example:
Used to normalize user input
*/
let emailInput = "Sachin@Gmail.Com";
console.log(emailInput.toLowerCase());

/*
trim example:
Used to remove extra spaces from user input
*/
let rawInput = "   Admin   ";
// console.log(rawInput);
console.log(rawInput.trim());

/*
includes example:
Used to check presence of keyword
*/
let pageUrl = "https://example.com/dashboard";
console.log(pageUrl.includes("dashboard"));

/*
slice example:
Used to extract part of string
*/
let orderId = "ORDER_12345";
console.log(orderId.slice(6));

/*
replace example:
Used to mask sensitive data
*/
let phoneNumber = "9876543210";
let maskedPhone = phoneNumber.replace("9876", "XXXX");
console.log(maskedPhone);

/*
split example:
Used to convert string to array
*/
let skills = "HTML,CSS,JavaScript";
let skillsArray = skills.split(",");
console.log(skillsArray);

/*
Template literal example:
Used to display dynamic message
*/
let userRole = "Admin";
let greeting = `Hello ${userName}, your role is ${userRole}`;
console.log(greeting);

/*
String comparison example:
Used for login validation
*/
let enteredPassword = "admin123";
let storedPassword = "admin123";
console.log(enteredPassword === storedPassword);
