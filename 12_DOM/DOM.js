/*
Selecting elements example:
Used to select elements from HTML
*/
let heading = document.getElementById("mainHeading");
// console.log(heading);


/*
Changing text content:
Used to update page heading
*/
heading.innerText = "Welcome to DOM Learning";

/*
Changing style:
Used to apply dynamic styling
*/
heading.style.color = "blue";

/*
Parent and child relationship example:
Used to understand DOM tree
*/
let menu = document.getElementById("menu");
// console.log(menu);

/*
childNodes example:
Includes elements, text nodes, and spaces
*/
// console.log(menu.childNodes);
// console.log("Total childNodes:", menu.childNodes.length);

/*
children example:
Includes only HTML elements
*/
// console.log(menu.children);
// console.log(menu.children[0].textContent);

// console.log("Total children:", menu.children.length);

/*
Accessing specific child element:
Used to get first menu item
*/
// console.log(menu.children[1].innerText);

/*
Looping through children:
Used to apply style to menu items
*/
// for (let item of menu.children) {
//     item.style.color = "green";
// }

/*
Creating new element:
Used to add new menu item dynamically
*/
// let newItem = document.createElement("li");
// newItem.innerText = "Contact";
// menu.appendChild(newItem);
// console.log(newItem);

/*
Removing element:
Used to remove last menu item
*/
// menu.removeChild(menu.lastElementChild);

/*
Event example:
Used to handle button click
*/
// let button = document.getElementById("actionBtn");

// button.addEventListener("click", function () {
//     alert("Button clicked");
// });

