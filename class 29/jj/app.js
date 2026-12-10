let product = [
  {
    name: "shoses",
    price: 399,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxquckf5SJ0-VfZ0hNMUrbeeH_Gdl0Ke5dbQOJqm0CIg&s=10",
  },
  {
    name: "shoses",
    price: 399,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxquckf5SJ0-VfZ0hNMUrbeeH_Gdl0Ke5dbQOJqm0CIg&s=10",
  },
  {
    name: "shoses",
    price: 399,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxquckf5SJ0-VfZ0hNMUrbeeH_Gdl0Ke5dbQOJqm0CIg&s=10",
  },
];

function showproduct() {
  let productlist = document.getElementById("productList");
  if (productlist) {
    product.map(function (product, index) {
      let item = `
            <div>
                <img src = "${product.image}">
                <h3> ${product.name} </h3>
                <p> ${product.price} </p>
                <button onclick = "addToCart(${index})">Add To cart </button> 
            </div>
              `;
      productList.innerHTML += item;
    });
  }
}
showproduct();
let cart = JSON.parse(localStorage.getItem("cart")) || [];
console.log(cart);

function addToCart(index) {
  cart.push(product[index]);
  cartCounter();
  localStorage.setItem("cart", JSON.stringify(cart));
}

function cartCounter() {
  document.getElementById("cardCount").innerHTML = cart.length;
}
cartCounter();
function showCart() {
  let cartlist = document.getElementById("cartList");
  if (cartlist) {
    cart.map(function (cart, index) {
      let item = `
        <div>
        <img src= "${cart.image}">
        <h3>${cart.name}</h3>
        <p>${cart.price}</p>
        <button onclick = "removecart(${index})">remove</button>
        </div>`;
      cartList.innerHTML += item;
    });
  }
}
showCart();

function removecart(index){
    cart.splice(index,1)
    localStorage.setItem("cart", JSON.stringify (cart));
}
