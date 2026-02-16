/*
Object creation example:
Used to store user profile information
*/

let userProfile = {
    name: "Sachin",
    email: "sachin@gmail.com",
    role: "Admin",
    isActive: true
};

console.log(userProfile);

/*
Accessing object properties:
Used to read user details
*/
console.log(userProfile.name);
console.log(userProfile["email"]);

/*
Updating object property:
Used to update user role
*/
userProfile.role = "Super Admin";
console.log(userProfile.role);

/*
Adding new property:
Used to add last login information
*/
userProfile.lastLogin = "17-Jan-2026";
console.log(userProfile);

/*
Deleting property:
Used to remove inactive data
*/
delete userProfile.isActive;
console.log(userProfile);

/*
Object method example:
Used to display full user information
*/
let employee = {
    name: "Rahul",
    salary: 40000,
    getSalaryDetails: function () {
        return this.name + " earns " + this.salary;
    }
};

console.log(employee.getSalaryDetails());

/*
this keyword example:
Used to refer current employee object
*/
let product = {
    productName: "Laptop",
    price: 60000,
    showDetails: function () {
        console.log(this.productName, this.price);
    }
};
product.showDetails();

/*
Nested object example:
Used to store order with delivery address
*/
let order = {
    orderId: 101,
    amount: 2500,
    deliveryAddress: {
        city: "Bangalore",
        pincode: 560001
    }
};

console.log(order.deliveryAddress.city);

/*
Object iteration using for in:
Used to read user settings
*/
let appSettings = {
    theme: "dark",
    language: "en",
    version: "1.0"
};

for (let key in appSettings) {
    console.log(key + " : " + appSettings[key]);
}

/*
Real-time object use case:
Used to update order status
*/
let orderDetails = {
    orderId: 501,
    status: "PLACED"
};

orderDetails.status = "DELIVERED";
console.log(orderDetails);


let emp = {
    emp_name: 'Sagar',
    emp_sal: 40000,
    emp_id: 123,
    details: function () {
        return this.emp_name + " " + this.emp_id
    }
}
console.log(emp.details());

// for(let data in emp){
//     console.log(emp[data]);
// }

console.log("Sallow Copy");



 

