/*
if statement example:
Used to check whether user is logged in
*/
let isUserLoggedIn = true;

if (isUserLoggedIn) {
    console.log("User dashboard loaded");
}

/*
if else statement example:
Used to validate payment status
*/
let paymentStatus = true;

if (paymentStatus) {
    console.log("Payment successful");
} else {
    console.log("Payment failed");
}

/*
else if statement example:
Used to assign user role based on experience
*/
let experienceYears = 6;

if (experienceYears < 1) {
    console.log("Fresher");
} else if (experienceYears >= 1 && experienceYears < 3) {
    console.log("Junior Developer");
} else if (experienceYears >= 3 && experienceYears < 6) {
    console.log("Mid-Level Developer");
} else {
    console.log("Senior Developer");
}

/*
Nested if example:
Used to check login and admin access
*/
let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn) {
    if (isAdmin) {
        console.log("Admin dashboard");
    } else {
        console.log("User dashboard");
    }
}

/*
switch statement example:
Used to display order status
*/
let orderStatus = "SHIPPED"; 

switch (orderStatus) {
    case "PLACED":
        console.log("Order placed successfully");
        break;

    case "SHIPPED": 
        console.log("Order is on the way");
        break;

    case "DELIVERED":
        console.log("Order delivered");
        break;

    default:
        console.log("Invalid order status");
}





