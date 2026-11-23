// AtM

// let pass = +prompt("enter pass");
// console.log("pass")
// if(pass === "1234"){
//     let balance =5000;
//     let amount = +prompt("enter amount");
//     if(amount > balance){
//         console.log("insuficient balanc");
//     }else{
//         balance = balance - amount;
//         console.log("balance:",balance);
//         console.log("withraw:",amount);
//     }
// }else{
//     console.log("wrong pass");
// }

// &&&&&&&  calculator &&&&&

// let  num1 =+prompt( " enter first num") 
// let  sign =prompt( " enter operator (*,-,+,/)") 
// let  num2 =+prompt( " enter second num")
// if ( sign == "+"){
//     console.log( num1 + num2)
// } else if( sign == "-"){
//     console.log( num1 - num2)
// }else if (sign == "*"){
//     console.log( num1 * num2) 
// }else if ( sign == "/"){
//     console.log(num1 / num2)
// }else{
//     console.log("Invalid Input")
// }
//  mark sheet 
// let marks = +prompt("Enter marks")
// if(marks > 100 ){
//     console.log("invailid no");
    
// }

let fruits = ["apple" ,"banana" , "grapes"]
// fruits.pop() //remove last item
// fruits.push("mango") //add last item

// fruits.shift(); //remove first item
fruits.unshift("mango") // add first item

console.log(fruits.length);