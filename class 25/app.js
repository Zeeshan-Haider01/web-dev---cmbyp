function addTask() {
    let task = document.getElementById("task").value;

    let li = `
        <li>
            ${task}
            <button onclick="this.parentElement.remove()">Delete</button>
        </li>
    `;

    document.getElementById("taskList").innerHTML += li;
}









function showmenu(){
    document.getElementById("menu-wrapper").classList.toggle("active")
}

let fruits = ["apple", "banana", "grapes"]

// for(let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }

fruits.map(function(fruit){
    console.log(fruit)
})