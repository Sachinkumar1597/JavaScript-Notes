/*
Array creation example:
Used to store product names
*/
let products = ["Laptop", "Mouse", "Keyboard"];
console.log(products);

/*
Accessing array elements:
Used to get specific product
*/
console.log(products[0]);
console.log(products[1]);

/*
Updating array elements:
Used to update product name
*/
products[1] = "Wireless Mouse";
console.log(products);

/*
Array length example:
Used to count products
*/
console.log(products.length);

/*
push method example:
Used to add product to cart
*/
products.push("Monitor");
console.log(products);

/*
pop method example:
Used to remove last product
*/
products.pop();
console.log(products);

/*
unshift method example:
Used to add product at beginning
*/
products.unshift("Tablet");
console.log(products);

/*
shift method example:
Used to remove first product
*/
products.shift();
console.log(products);

/*
for loop iteration example:
Used to process orders
*/
for (let i = 0; i < products.length; i++) {
    console.log("Product:", products[i]);
}

/*
for of loop example:
Used to display cart items
*/
for (let item of products) {
    console.log("Cart Item:", item);
}

/*
forEach example:
Used to log products with index
*/
products.forEach(function(item, index) {
    console.log(index, item);
});

products.forEach((data, i)=>{
    console.log(data,i);
})

/*
map method example:
Used to apply discount on prices
*/
let prices = [1000, 2000, 3000];

let discountedPrices = prices.map(function(price) {
    return price - 200;
});
console.log(discountedPrices);

/*
filter method example:
Used to get expensive products
*/
let expensiveProducts = prices.filter(function(price) {
    return price > 1500;
});
console.log(expensiveProducts);

/*
find method example:
Used to find specific price
*/
let foundPrice = prices.find(function(price) {
    return price === 2000;
});
console.log(foundPrice);

/*
includes method example:
Used to check item availability
*/
console.log(products.includes("Laptop"));
console.log(products.includes("Phone"));

/*
slice method example:
Used to copy part of array
*/
let selectedProducts = products.slice(0, 2);
console.log(selectedProducts);

/*
splice method example:
Used to add or remove elements
*/
products.splice(1, 1, "Gaming Mouse");
console.log(products);

/*
reduce method example:
Used to calculate total cart value
*/
let cartTotal = prices.reduce(function(total, price) {
    return total + price;
}, 0);
console.log(cartTotal);
