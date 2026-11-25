// const nums = ["daniyal", "pervaiz", "zeeshan", "zuhaib", "arif" , "abdullah"];
// // const nums = [4, 1,2, 3,10000, 5, 2];

// // nums.push(5);                    // [1, 2, 3, 4, 5]
// // nums.pop();                      // returns 5
// // nums.unshift(0);                 // [0, 1, 2, 3, 4]
// // nums.shift();                    // returns 0
// // console.log(nums.slice(0, 4))
// // nums.splice(3 , 0 , "jalil")
// // console.log(nums.concat(["waleed" , "matiullah"]))
// // console.log(nums.at(-2))                     // 4
// // console.log(nums.includes("zuhaib"))               // true
// // console.log(nums.indexOf("arif"))               // 4
// // console.log(nums.reverse())               // 4
// // console.log(nums.sort())               // 4
// console.log(nums.join(" * "))               // 4

// Object in js


let student = {
    name: "Ali",
    age: 20,
    course: "Web Development",
    city: "Karachi"
};

// console.log(Object.keys(student));

// Get all values
// console.log(Object.values(student));

// Get keys and values
// console.log(Object.entries(student));

// Dot notation
// console.log(student);
// console.log(student.name);
// console.log(student.age);
// console.log(student.course);

// Bracket notation
// console.log(student["name"]);
// console.log(student["age"]);

// Update Object Values
// student.name = "Ahmed";
// student.age = 22;

// console.log(student);

// Add New Properties
// student.email = "ahmed@gmail.com";
// student.marks = 85;

// console.log(student);

// Delete Properties
// delete student.city;
// console.log(student);


// Object with Multiple Data Types

// let employee = {
//     name: "Zeeshan",
//     age: 25,
//     salary: 50000,
//     isActive: true,
//     skills: ["HTML", "CSS", "JavaScript"]
// };

// console.log(employee.name);
// console.log(employee.salary);
// console.log(employee.skills);
// console.log(employee.skills[0]);


//  Object Inside Object (Nested Object)

// let student = {
//     name: "Ali",
//     age: 20,
//     address: {
//         city: "Karachi",
//         country: "Pakistan"
//     }
// };

// console.log(student.name);
// console.log(student.address.city);
// console.log(student.address.country);


//  Array of Objects

// let students = [
//     {
//         name: "Ali",
//         marks: 85,
//     },
//     {
//         name: "Ahmed",
//         marks: 90
//     },
//     {
//         name: "Sara",
//         marks: 95 
//     } 
// ];

// for (let i = 0; i < students.length; i++) {
//     console.log("Name = " , students[i].name , "marks = " , students[i].marks)
// }

// console.log(students[0].name);
// console.log(students[1].marks);
// console.log(students[2].name);


// Get all keys
// console.log(Object.keys(student));

// Get all values
// console.log(Object.values(student));

// Get keys and values
// console.log(Object.entries(student));


// function sayHello() {

//   console.log("Welcome to class!");
  
// }

// function doDrint() {

//     console.log("Welcome to class!");
//     console.log("Welcome to class!");
//     console.log("Welcome to class!");
//     console.log("==============");
// }

// doDrint()
// doDrint()
// doDrint()

// sayHello(); 

// // With inputs (Parameters & Arguments):

// function sayHello(name){
//     console.log("Hello " , name)
// }
// sayHello("Ali");
// sayHello("Daniyal");
// sayHello("pervaiz");


// // 2. Default Values (If Someone Forgets an Input)

// function greet(name = "Student") {
//   console.log("Hello, " + name);
// }

// greet("Zain"); // "Hello, Zain"
// greet();
//        // "Hello, Student"

// function add(a, b) {
//    return a + b;
// }
// console.log(add(12 ,10))

// function sub(a, b) {
//    return a - b;
// }
// console.log(sub(10 ,3))

// function mul(a, b) {
//    return a * b;
// }
// console.log(mul(12 ,10))

// function add(a, b) {
//    return a + b;
// }

// console.log(add(12 ,10))

// document.write("test")

// function sub(a, b) {
//   console.log(a - b);
// }
// sub(12 ,10)

// function mul(a, b) {
//   console.log(a * b);
// }
// mul(12 ,10)

// function add(a, b) {
//   console.log(a + b);
// }

// add(12 ,10)
// function add(a, b) {
//   console.log(a + b);
// }

// add(12 ,10)

// // Sending an answer back (return):


// function add(a, b) {
//   return a + b;
// }


// function sub(a, b) {
//   return a - b;
// }

// function mul(a, b) {
//   return a * b;
// }

// function div(a, b) {
//   if (b === 0) {
//     return "Cannot divide by zero";
//   }
//   return a / b;
// }

// function checkAge(age) {
//   if (age < 0) {
//     return; // Stop early for invalid input
//   }
//   console.log("Age is: " + age);
// }

// checkAge(-13);
// checkAge(16)
// checkAge(-6)
// checkAge(19)

// console.log(add(10, 5)); // 15
// console.log(sub(10, 5)); // 5
// console.log(mul(10, 5)); // 50
// console.log(div(10, 5)); // 2
// console.log(div(10, 0)); // "Cannot divide by zero"

// let total = add(5, 3);
// console.log(total); // 8

// // 1. Vending Machine (return gives you something back)

function buySnack(coins) {
  if (coins == 50) {
    return "Chips";
  }else if(coins == 40){
    return "biscuit";
  }else if (coins == 100){
      return "juice";
  }
  return "Not enough coins";
}

console.log(buySnack(50)); 
console.log(buySnack(40)); 
console.log(buySnack(10)); 
console.log(buySnack(100));

// // 2. Grading a Quiz (one rule, many students)

function checkPass(score) {
  if (score >= 50) {
    return "Pass";
  }
  return "Try again";
}
console.log(checkPass(78)); // "Pass"
console.log(checkPass(42)); // "Try again"

// // 3. Shopping Discount (calculating a value)
function finalPrice(price, discount) {
  return price - discount;
}
let pay = finalPrice(1200, 200);
console.log(pay); // 1000



// create 5 diff array of obj then loop over the array

// each object should have 5 key - value

// let cars = [
//     {
//         brand : "bmw",
//         price: "$10000",
//         color: "black",
//         registration: 2020
//     },
//     {
//         brand : "Audi",
//         price: "$20000",
//         color: "white",
//         registration: 2026
//     },
//     {
//         brand : "Tesla",
//         price: "$30000",
//         color: "gray",
//         registration: 2024
//     },
//     {
//         brand : "Byd",
//         price: "$40000",
//         color: "black",
//         registration: 2026
//     }
// ]

// for(let i = 0; i < cars.length; i++){
//     console.log(cars[i].brand , cars[i].price, cars[i].color, cars[i].registration, )
// }