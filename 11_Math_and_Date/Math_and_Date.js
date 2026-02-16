/*
Math.round example:
Used to round off bill amount
*/
let billAmount = 499.6;
console.log(Math.round(billAmount));

/*
Math.floor example:
Used to calculate completed items
*/
let completedTasks = 7.9;
console.log(Math.floor(completedTasks));

/*
Math.ceil example:
Used to calculate minimum required pages
*/
let totalRecords = 10.1;
console.log(Math.ceil(totalRecords));

/*
Math.random example:
Used to generate OTP
*/
let otp = Math.floor(Math.random() * 10000);
console.log(otp);

/*
Math.max and Math.min example:
Used to find highest and lowest salary
*/
let salaries = [25000, 40000, 32000];
console.log(Math.max(...salaries));
console.log(Math.min(...salaries));

/*
Date object creation:
Used to get current date and time
*/
let currentDate = new Date();
console.log(currentDate);

/*
getFullYear example:
Used to show current year in footer
*/
console.log(currentDate.getFullYear());

/*
getMonth example:
Used to get current month
*/
console.log(currentDate.getMonth());

/*
getDate example:
Used to get today's date
*/
console.log(currentDate.getDate());

/*
getDay example:
Used to get day of the week
*/
console.log(currentDate.getDay());

/*
getHours and getMinutes example:
Used to display current time
*/
console.log(currentDate.getHours());
console.log(currentDate.getMinutes());

/*
Real-time Date use case:
Used to display greeting based on time
*/
let hour = currentDate.getHours();

if (hour < 12) {
    console.log("Good Morning");
} else if (hour < 18) {
    console.log("Good Afternoon");
} else {
    console.log("Good Evening");
}
