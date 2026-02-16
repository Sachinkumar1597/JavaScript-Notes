/*
Problem example:
Direct assignment copies reference, not actual data
*/
// let userOne = {
//     name: "Sachin",
//     address: {
//         city: "Bangalore"
//     }
// };

// let userTwo = userOne;

// userTwo.name = "Rahul";
// userTwo.address.city = "Chennai";

// console.log(userOne);
// console.log(userTwo);

/*
Shallow copy example using Object.assign:
Nested object reference is still shared
*/
// let employeeOne = {
//     name: "Amit",
//     salary: 50000,
//     department: {
//         name: "IT"
//     }
// };

// let employeeTwo = Object.assign({}, employeeOne);

// employeeTwo.name = "Rohit";
// employeeTwo.department.name = "HR";

// console.log(employeeOne);
// console.log(employeeTwo);

/*
Shallow copy example using spread operator:
Same issue with nested objects
*/
// let productOne = {
//     productName: "Laptop",
//     price: 60000,
//     specs: {
//         ram: "16GB"
//     }
// };
// let productTwo = { ...productOne };

// productTwo.productName = "Gaming Laptop";
// productTwo.specs.ram = "32GB";

// console.log(productOne);
// console.log(productTwo);

/*
Deep copy example using JSON methods:
Creates a fully independent copy
*/
// let orderOne = {
//     orderId: 101,
//     amount: 2500,
//     delivery: {
//         city: "Mumbai"
//     }
// };

// let orderTwo = JSON.parse(JSON.stringify(orderOne))
// orderTwo.delivery.city = "Pune";

// console.log(orderOne);
// console.log(orderTwo); 
// ================================
// console.log(orderOne);

// let data = JSON.stringify(orderOne)
// console.log(data);

// let string_data= '{"name":"Sachin","Status":"Active"}'
// console.log(string_data);

// let obj_data=JSON.parse(string_data)
// console.log(obj_data);


/*
Deep copy real-time use case:
Used when updating state without affecting original data
*/
// let originalSettings = {
//     theme: "dark",
//     notifications: {
//         email: true
//     }
// };

// let updatedSettings = JSON.parse(JSON.stringify(originalSettings));
// updatedSettings.notifications.email = false;

// console.log(originalSettings);
// console.log(updatedSettings);


let o_student = {
    std_name: 'Sagar',
    std_id: 4,
    marks: {
        DSA: 6,
        python: 7
    }
}
// Shallow Copy

// let c_student = { ...o_student }
// c_student.std_id = 5
// c_student.marks.DSA = 10
// console.log("Before Copy:", o_student);
// console.log("After Copy:", c_student);

// console.log(o_student);
// from Obj to string
// const stringify_data = JSON.stringify(o_student)
// console.log(stringify_data);

// let std = '{ "std_name": "Sagar", "std_id": 4, "marks": { "DSA": 6, "python": 7 } }'
// String to Object
// let obj_data = JSON.parse(std)
// console.log(obj_data);

// Deep Copy
let d_student = JSON.parse(JSON.stringify(o_student))
d_student.std_name = 'Sachin'
d_student.marks.DSA=100
console.log("Orginal: ",o_student);
console.log("Duplicate ",d_student);



