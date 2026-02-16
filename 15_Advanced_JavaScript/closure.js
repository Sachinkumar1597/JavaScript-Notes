/*
Closure example:
Used to track login count
*/
function loginCounter() {
    let count = 0;

    return function () {
        count++;
        console.log("Login count:", count);
    };
}

let userLogin = loginCounter();
userLogin();
userLogin();
userLogin();

/*
Closure real-time use case:
Used to protect sensitive data
*/
function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit: function (amount) {
            balance += amount;
            console.log("Balance after deposit:", balance);
        },
        withdraw: function (amount) {
            balance -= amount;
            console.log("Balance after withdrawal:", balance);
        }
    };
}

let account = createBankAccount(5000);
account.deposit(2000);
account.withdraw(1000);
