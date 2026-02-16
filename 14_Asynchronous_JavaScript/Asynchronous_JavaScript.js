/*
Synchronous example:
Each step blocks the next step
*/
// console.log("Start order process");
// console.log("Validate user");
// console.log("Order completed");

// console.log("====================");
/*
Asynchronous example using setTimeout:
Order confirmation happens later
*/
// console.log("Order placed");

// setTimeout(function () {
//     console.log("Order confirmation sent");
// }, 2000);

// console.log("User can continue browsing");

/*
setInterval example:
Used to update live timer
*/
// let counter = 0;

// let timer = setInterval(function () {
//     counter++;
//     console.log("Timer running:", counter);
//     if (counter === 3) {
//         clearInterval(timer);
//         console.log("Timer stopped");
//     }
// }, 1000);

/*
Callback example:
Used after payment processing
*/

// function processPayment(amount, callback) {
//     console.log("Processing payment:", amount);
//     setTimeout(function () {
//         console.log("Payment successful");
//         callback();
//     }, 2000);
// }
// function sendReceipt() {
//     console.log("Receipt sent to user");
// }
// processPayment(2500, sendReceipt);

/*
Promise example:
Used for order delivery status
*/

// let myPromisedata = new Promise((resolve, reject) => {
//     let success = false
//     if (success) {
//         resolve('Task Completed')
//     } else {
//         reject('Task Failed')
//     }
// })
// console.log(myPromisedata);

// myPromisedata
// .then((result) => console.log(result))
// .catch((error) => console.error(error))


// function checkDeliveryStatus() {

//     return new Promise(function (resolve, reject) {
//         let isDelivered = true;

//         setTimeout(function () {
//             if (isDelivered) {
//                 resolve("Order delivered");
//             } else {
//                 reject("Delivery failed");
//             }
//         }, 2000);
//     });
// }

// checkDeliveryStatus()
//     .then(function (message) {
//         console.log(message);
//     })
//     .catch(function (error) {
//         console.log(error);
//     });

/*
async and await example:
Used to fetch user data smoothly
*/

// async function Apidata() {
//     try {
//         let response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
//         console.log(response);
//         let data = await response.json()
//         console.log(data);
//         console.log(data.title);
//     } catch (error) {
//         console.log("Error fetching data");
//     }
// }
// Apidata()

// async function fetchUserData() {
//     try {
//         let response = await fetch("https://jsonplaceholder.typicode.com/users/1");
//         let data = await response.json();
//         console.log(data.name);
//     } catch (error) {
//         console.log("Error fetching data");
//     }
// }

// fetchUserData();

/*
Real-time async flow:
Used to simulate login and dashboard loading
*/
// function loginUser() {
//     return new Promise(function (resolve) {
//         setTimeout(function () {
//             resolve("Login successful");
//         }, 1500);
//     });
// }

// function loadDashboard() {
//     return new Promise(function (resolve) {
//         setTimeout(function () {
//             resolve("Dashboard loaded");
//         }, 1500);
//     });
// }

// async function startApplication() {
//     let loginMessage = await loginUser();
//     console.log(loginMessage);

//     let dashboardMessage = await loadDashboard();
//     console.log(dashboardMessage);
// }

// startApplication();
