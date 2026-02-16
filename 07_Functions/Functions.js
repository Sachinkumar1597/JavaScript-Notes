/*
Function declaration example:
Used to calculate total order amount
*/
function calculateOrderTotal(price, tax) {
    return price + tax;
}
console.log(calculateOrderTotal(1000, 180));

/*
Function declaration example:
Used to display welcome message
*/
function showWelcomeMessage(userName) {
    return "Welcome " + userName;
}
console.log(showWelcomeMessage("Sachin"));

/*
Function expression example:
Used to apply discount on product
*/
let applyDiscount = function(price, discount) {
    return price - discount;
};
console.log(applyDiscount(2000, 300));

/*
Function expression example:
Used to calculate monthly salary
*/
let calculateMonthlySalary = function(basicSalary, bonus) {
    return basicSalary + bonus;
};
console.log(calculateMonthlySalary(30000, 5000));

/*
Arrow function example:
Used to check login status
*/
let checkLoginStatus = (isLoggedIn) => {
    return isLoggedIn ? "Login successful" : "Login failed";
};
console.log(checkLoginStatus(true));

/*
Arrow function example:
Used to count cart items
*/
let getCartItemCount = items => items.length;
console.log(getCartItemCount(["Laptop", "Mouse", "Keyboard"]));

/*
Callback function example:
Used to perform action after payment success
*/
console.log("=====Callback function=========");
function processPayment(amount, callback) {
    console.log("Processing payment of", amount);
    callback();
}

function paymentSuccess() {
    console.log("Payment completed successfully");
}

processPayment(1500, paymentSuccess);

// ======================================


function processPayment1(amt, notify){
    console.log('Processing Payment of ', amt);
    setTimeout(()=>{
        console.log('Payment Successfull');
        notify()
    },2000)  
}

function sendNotification(){
    console.log('Notification sent to user');
}

processPayment1(1000,sendNotification)

function LoginUser(username, callback){
    console.log('Loging user is: ',username);
    setTimeout(()=>{
        callback();
    },1500)
}
LoginUser('Sachin', function(){
    console.log('Dashboard Loaded');
})

console.log("=====Higher-order function=========");
/*
Higher-order function example:
Used to apply different tax calculations
*/
function applyTax(price, taxFunction) {
    return taxFunction(price);
}

function gst(price) {
    return price + price * 0.18;
}

function serviceTax(price) {
    return price + price * 0.10;
}

console.log(applyTax(1000, gst));
console.log(applyTax(1000, serviceTax));

console.log("=====IIFE function=========");
/*
IIFE example:
Used to initialize application settings
*/
(function () {
    let appName = "Learning Platform";
    let version = "1.0";
    console.log(appName, version);
})();
/*
Another IIFE example:
Used to protect sensitive data
*/
(function () {
    let adminPassword = "secret123";
    console.log("Admin module loaded");
})();
