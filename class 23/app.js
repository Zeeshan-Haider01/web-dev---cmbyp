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
console.log(Object.entries(student));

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
//         marks: 85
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
// for (let index = 0; index < students.length; index++) {
//     console.log(students[index].name , students[index].marks)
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