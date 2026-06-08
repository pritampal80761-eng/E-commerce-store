fetch("http://localhost:5000/api/products")
.then(res=>res.json())
.then(data=>{

let html="";

data.forEach(product=>{

html+=`
<div class="card">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button onclick='addToCart(${JSON.stringify(product)})'>
Add To Cart
</button>

</div>
`;

});

document.getElementById("products").innerHTML=html;

});

function addToCart(product){

let cart=
JSON.parse(localStorage.getItem("cart")) || [];

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Added To Cart");

}