/*
Click event example:
Used to perform action on button click
*/
// let saveButton = document.getElementById("saveBtn");

// saveButton.addEventListener("click", function () {
//     console.log("Data saved successfully");
// });

/*
Input event example:
Used to track live typing
*/
// let nameInput = document.getElementById("nameInput");

// nameInput.addEventListener("input", (event)=>{
//     console.log('Data added', event.target.value);
// })

/*
Change event example:
Used to detect selection change
*/
// let roleSelect = document.getElementById("roleSelect");

// roleSelect.addEventListener("change", function (e) {
//     console.log("Selected role:", e.target.value);
// });

/*
Submit event example:
Used to validate form before submission
*/
// let loginForm = document.getElementById("loginForm");

// loginForm.addEventListener("submit", function (event) {
//     event.preventDefault();
//     console.log("Form submitted");
// });

/*
Event object example:
Used to identify clicked element
*/
// let menu = document.getElementById("menu");

// menu.addEventListener("click", function (event) {
//     console.log("Clicked item:", event.target.innerText);
// });

/*
Event bubbling example:
Clicking child triggers parent handler
*/
// let card = document.getElementById("card"); // parent
// let deleteButton = document.getElementById("deleteBtn"); //child

// card.addEventListener("click", function () {
//     console.log("Card clicked");
// },true);

// deleteButton.addEventListener("click", function () {
//     console.log("Delete button clicked");
// });

/*
stopPropagation example:
Stops event bubbling
*/
// deleteButton.addEventListener("click", function (event) {
//     event.stopPropagation();
//     console.log("Delete button clicked without bubbling");
// });

/*
Event capturing example:
Third parameter true enables capturing
*/
// document.body.addEventListener("click", function () {
//     console.log("Body clicked in capturing phase");
// }, true);
