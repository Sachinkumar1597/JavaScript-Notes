/*
this in object method:
Used to access current user data
*/
let user = {
    name: "Sachin",
    role: "Admin",
    showDetails: function () {
        console.log(this.name, this.role);
    }
};
user.showDetails();

/*
this in regular function:
Refers to global object
*/
function showAppName() {
    console.log(this);
}
showAppName();

/*
this in arrow function:
Inherits this from outer scope
*/
let product = {
    productName: "Laptop",
    showProduct: () => {
        console.log(this);
    }
};
product.showProduct();
