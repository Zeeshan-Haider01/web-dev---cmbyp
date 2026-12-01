
// console.dir(document , "doc")
// 1. innerText - change plain words


// let paragraph = document.getElementById("para")

// paragraph.innerText = "hello world";
// paragraph.style.color = "red";
// paragraph.style.backgroundColor = "green";

// let box = document.getElementById("box")
// box.innerHTML = "<p>para added from js</p>"
// box.classList.add("big-blue");
// box.classList.remove("box");

// box.style.cssText = `
// color: white;
// background-color: blue;
// padding: 12px;
// border-radius: 10px; 
// `;

// let para = document.getElementsByTagName('p')
// para[2].innerText = "red"

// let para = document.getElementsByClassName('para')
// para[3].innerText = "hello"

// let box = document.getElementById("box")

// function changBg() {
//        box.style.backgroundColor = "red" 
// }

// document.getElementById("head").innerText = "new heading";
// document.getElementById("head").style.color = "green";

// const box = 
// box.innerText = "Hello Class 3!";

// // 2. innerHTML - add words with HTML tags
// box.innerHTML = "<b>Hello Class 3!</b>";

// // 3. classList.add - add a style class
// box.classList.add("big-blue");

// // 4. classList.remove - remove a style class
// box.classList.remove("big-blue");

// // 5. classList.toggle - turn a style class on or off like a light switch
// box.classList.toggle("glow");

// // 6. getElementsByTagName - grab all items with the same tag name
// const allParagraphs = document.getElementsByTagName("p");
// allParagraphs[0].innerText = "First paragraph changed!";

// // 7. getElementsByClassName - grab all items with the same class name
// const allStars = document.getElementsByClassName("star");
// allStars[0].classList.add("glow");

// const firstStar = document.querySelector(".star");
// firstStar.style.backgroundColor = "yellow";

// box.style.color = "purple";
// box.style.fontSize = "24px";

// box.style.cssText = `
//   color: white;
//   background-color: blue;
//   padding: 12px;
//   border-radius: 10px;
// `;


// let document = {
//     html: {
//         head:{
//             meta:"test",
//             title:"doc",
//         },
//         body:{
//             h1: "test",
//             h2: "test"
//         }
//     }
// }

// document.html.body.h1.innerText = "new"
// document.getElementById("heading").innerText = "new"



function bgChange(){
    document.getElementById("box").style.backgroundColor = "red";
}

function RemoveBgColor(){
    document.getElementById("box").style.backgroundColor = "white";
}

function textChange(){
    document.getElementById("text").innerText = "Hello World";
}

function addClass(){
    document.getElementById("box").classList.add("box")
}

function removeClass(){
    document.getElementById("box").classList.remove("box")
}

function toggleClass(){
    document.getElementById("box").classList.toggle("box")
}



