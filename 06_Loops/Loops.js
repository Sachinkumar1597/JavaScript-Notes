/*
for loop example:
Used to process multiple orders
*/
for (let orderNumber = 1; orderNumber <= 5; orderNumber++) {
    console.log("Processing order number:", orderNumber);
}


/*
for loop example:
Used to calculate total marks
*/
let totalMarks = 0;
for (let subject = 1; subject <= 3; subject++) {
    totalMarks = totalMarks + 50;
    // totalMarks += 50;
}
console.log("Total Marks:", totalMarks);

// 3 Students

/*
while loop example:
Used to retry login until attempts are finished
*/
let loginAttempts = 3;

while (loginAttempts > 0) {
    console.log("Login attempt remaining:", loginAttempts);
    loginAttempts--;
}


/*
while loop example:
Used to check wallet balance deduction
*/
let walletBalance = 1000;
while (walletBalance > 0) {
    walletBalance -= 250;
    console.log("Remaining balance:", walletBalance);
}

/*
do while loop example:
Used to show notification at least once
*/
let notificationCount = 0;

do {
    console.log("Showing notification");
    notificationCount++;
} while (notificationCount < 1);

/*
for of loop example:
Used to list products in cart
*/
let cartItems = ["Laptop", "Mouse", "Keyboard"];

// for(let i = 0; i <= cartItems.length; i++){
//     console.log(cartItems[i]);
// }

for (let item of cartItems) {
    console.log("Cart item:", item);
}

/*
for of loop example:
Used to display user names
*/
let users = ["Sachin", "Amit", "Rahul"];

for (let user of users) {
    console.log("User:", user);
}

/*
for in loop example:
Used to read user profile details
*/
let userProfile = {
    name: "Sachin",
    role: "Admin",
    isActive: true
};

for (let key in userProfile) {
    console.log(key, ":", userProfile[key]);
}

/*
for in loop example:
Used to read settings object
*/
let appSettings = {
    theme: "dark",
    language: "en",
    version: "1.0"
};

for (let setting in appSettings) {
    console.log(setting, ":", appSettings[setting]);
}
