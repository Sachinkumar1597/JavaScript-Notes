/*
Basic try catch example:
Used to handle unexpected errors
*/

// try {
//     let result = totalAmount + 100;
//     console.log(result);
// } catch (error) {
//     console.log("Error occurred:", error.message);
// }

/*
try catch finally example:
Used to clean up resources
*/
// try {
//     let price = 1000;
//     console.log(price / 10);
// } catch (error) {
//     console.log("Calculation error",error.message);
// } finally {
//     console.log("Calculation attempt completed");
// }

/*
Error object example:
Used to read error message
*/
// try {
//     JSON.parse("{invalidJson}");
// } catch (e) {
//     console.log(e.name);
//     console.log(e.message);
// }

/*
throw example:
Used to validate user input
*/
// function validateAge(age) {
//     if (age < 18) {
//         throw new Error("User is not eligible");
//     }
//     return "User is eligible";
// }

// try {
//     console.log(validateAge(16));
// } catch (error) {
//     console.log(error.message);
// }

/*
Logical error example:
Wrong calculation logic
*/
// function calculateDiscount(price) {
//     return price + 200;
// }
// console.log(calculateDiscount(1000));

/*
Error handling with promises:
Used to handle API failure
*/
// function fetchOrderStatus() {
//     return new Promise(function (resolve, reject) {
//         let isServerUp = false;

//         if (isServerUp) {
//             resolve("Order fetched successfully");
//         } else {
//             reject("Server not responding");
//         }
//     });
// }

// fetchOrderStatus()
//     .then(function (message) {
//         console.log(message);
//     })
//     .catch(function (error) {
//         console.log("Error:", error);
//     });

/*
Error handling with async await:
Used to safely fetch data
*/
// async function loadUserProfile() {
//     try {
//         let response = await fetch("https://invalid-url.com/user");
//         let data = await response.json();
//         console.log(data);
//     } catch (error) {
//         console.log("Failed to load user profile");
//     }
// }
// loadUserProfile();

// function Fetch_api(){
//     fetch('https://jsonplaceholder.typicode.com/posts')
//     .then(response => response.json())
//     .then(data => console.log(data))
// }
// Fetch_api()





