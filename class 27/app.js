// Products Array
// let products = [
//     {
//         name: "Headphones",
//         price: 4999,
//         image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
//     },
//     {
//         name: "Smart Watch",
//         price: 6999,
//         image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
//     },
//     {
//         name: "Shoes",
//         price: 5499,
//         image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
//     },
//     {
//         name: "Smart Watch",
//         price: 6999,
//         image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
//     },
//     {
//         name: "Shoes",
//         price: 5499,
//         image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
//     }
// ];

let productss = [] 
 
async function fetchData() {
    let response = await fetch('https://fakestoreapi.noksha.dev/api/products');
    let data = await response.json();
    productss = data.data;
    showProducts()
}
fetchData();


// Cart Array
let cart =  JSON.parse(localStorage.getItem("cart")) || [];

// Show Products
function showProducts() {
    let productsParent = document.getElementById("productList");
    if (productsParent) {
        productsParent.innerHTML = "";
        productss.map(function(product, index) {
            let item = `
                <div class="product">
                <img src="${product.image}">
                    <h3>${product.title}</h3>
                    <p>Rs. ${product.body}</p>

                    <button onclick="addToCart(${index})">
                        Add to Cart
                    </button>
                </div>
            `;
            productsParent.innerHTML += item;
        });
    }
}
showProducts();

// Add To Cart
function addToCart(index) {
    cart.push(productss[index]);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart()
    updateCartCount();
    alert("Product added to cart!");
}


// Update Cart Count
function updateCartCount() {
    document.getElementById("cartCount").innerHTML = cart.length;
}

// Show Cart
function showCart() {
    let cartList = document.getElementById("cartList");
    if (cartList) {
        cartList.innerHTML = "";
        let total = 0;
        cart.map(function(product, index) {
            total = total + product.price;
            let item = `
                <div class="cart-item">
                        <h3>${product.title}</h3>
                        <p>Rs. ${product.price}</p>
                    <button class="delete-btn"
                        onclick="deleteProduct(${index})">
                        Remove
                    </button>
                </div>
            `;
            cartList.innerHTML += item;
        });

        document.getElementById("total").innerHTML = "Total: Rs. " + total;

        if (cart.length === 0) {
            cartList.innerHTML = "<p>Your cart is empty!</p>";
        }
    }
}

// Delete Product
function deleteProduct(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showCart();
}

// Show Order Summary
function showCheckout() {
    let orderList = document.getElementById("orderList");
    if (orderList) {
        orderList.innerHTML = "";
        let total = 0;
        cart.map(function(product) {
            total = total + product.price;
            let item = `
                <p>
                    ${product.title} - Rs. ${product.price}
                </p>
            `;
            orderList.innerHTML += item;
        });

        document.getElementById("checkoutTotal").innerHTML = "Total: Rs. " + total;
    }
}


// Place Order
function placeOrder() {

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    if (name === "" || phone === "" || address === "") {
        alert("Please enter all details");
    }
    else if (cart.length === 0) {
        alert("Your cart is empty!");
    }
    else {
        alert("Order placed successfully! Thank you " + name);
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        window.location.href = "index.html";
    }
}



// Initial Functions
// showProducts();

showCart();

updateCartCount();

// Show Checkout
showCheckout();
