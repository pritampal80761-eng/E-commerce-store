let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let total=0;

cart.forEach(item=>{

let li=document.createElement("li");

li.innerText=
`${item.name} - ₹${item.price}`;

document
.getElementById("cartItems")
.appendChild(li);

total += item.price;

});

document
.getElementById("total")
.innerText=total;

async function placeOrder(){

await fetch(
"http://localhost:5000/api/orders",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
products:cart,
total:total
})
}
);

alert("Order Placed");

localStorage.removeItem("cart");

}
function clearCart(){

localStorage.removeItem("cart");

location.reload();

}
async function placeOrder() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          products: cart,
          total: total
        })
      }
    );

    const data = await response.json();
    console.log(data);

    alert("Order Placed");

    localStorage.removeItem("cart");

  } catch (error) {
    console.error(error);
    alert("Error: " + error.message);
  }
}