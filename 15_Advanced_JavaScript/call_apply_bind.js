/*
call example:
Used to reuse salary function for different employees
*/
function showSalary(currency) {
    console.log(this.name, this.salary, currency);
}

let employeeOne = {
    name: "Rahul",
    salary: 50000
};

let employeeTwo = {
    name: "Amit",
    salary: 60000
};

showSalary.call(employeeOne, "INR");
showSalary.call(employeeTwo, "INR");

/*
apply example:
Arguments passed as array
*/
showSalary.apply(employeeOne, ["USD"]);

/*
bind example:
Returns new function with fixed context
*/
let boundSalary = showSalary.bind(employeeTwo, "EUR");
boundSalary();
