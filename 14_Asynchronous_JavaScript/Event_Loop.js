
/*
Synchronous execution example:
Executed immediately in call stack
*/
// console.log("Start application");

// function loadUser() {
//     console.log("User loaded");
// }
// loadUser();

/*
setTimeout example:
Sent to Web API and callback queue
*/
// setTimeout(function () {
//     console.log("Delayed notification");
// }, 0);

/*
Promise example:
Sent to microtask queue
*/
// Promise.resolve().then(function () {
//     console.log("Promise resolved");
// });

/*
Final synchronous code:
Executed before async callbacks
*/
// console.log("End application");

/*
Expected output order explanation:
1. Start application
2. User loaded
3. End application
4. Promise resolved
5. Delayed notification
*/

/*
Real-time Event Loop example:
Simulating login and dashboard loading
*/
console.log("Login started");

setTimeout(function () {
    console.log("Dashboard loaded");
}, 2000);

Promise.resolve().then(function () {
    console.log("User authenticated");
});

console.log("Waiting for response");




