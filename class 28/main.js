let product=[
    {
        name:"shose",
        price:4999,
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

     {
        name:"shose",
        price:4999,
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

     {
        name:"shose",
        price:4999,
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

    
]

function showProduct(){
    let productlist=document.getElementById("productList");
    product.map(function(product,index){
        let item=`
         <div>
         <img src ="${product.image}">
         <h3>${product.name}</h3>
         <p>${product.price}</p>

         <button onclick="addToCart(${index})">Add to car</button>
         </div>
        `;
        productList.innerHTML+=item;
    })
}

showProduct()