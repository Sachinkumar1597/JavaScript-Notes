/*
Project Step 1:
Synchronous code starts execution
*/
console.log("Application started");

/*
Project Step 2:
Login function returns a promise
*/
function loginUser() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("User logged in");
        }, 2000);
    });
}

/*
Project Step 3:
Fetch user profile asynchronously
*/
function fetchUserProfile() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("User profile data loaded");
        }, 1500);
    });
}

/*
Project Step 4:
Load dashboard asynchronously
*/
function loadDashboard() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Dashboard loaded");
        }, 1000);
    });
}

/*
Project Step 5:
Async function controls execution flow
*/
async function startDashboard() {
    console.log("Login process started");

    let loginMessage = await loginUser();
    console.log(loginMessage);

    let profileMessage = await fetchUserProfile();
    console.log(profileMessage);

    let dashboardMessage = await loadDashboard();
    console.log(dashboardMessage);

    console.log("User can now access dashboard");
}

/*
Project Step 6:
Calling async function
*/
startDashboard();

/*
Project Step 7:
Synchronous code continues executing
*/
console.log("UI remains responsive");

/*
Project Step 8:
Promise microtask example
*/
Promise.resolve().then(function () {
    console.log("Microtask executed: Session initialized");
});

/*
Expected execution order explanation:
1. Application started
2. Login process started
3. UI remains responsive
4. Microtask executed
5. User logged in
6. User profile data loaded
7. Dashboard loaded
8. User can now access dashboard
*/
