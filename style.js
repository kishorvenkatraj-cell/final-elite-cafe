let total = 0;
function addtocart(name, price) {
    let cart = document.getElementById("cart");
    let item = document.createElement("li");
    item.innerHTML = (name + '-$' + price);
    cart.appendChild(item);
    total = total + price;
    document.getElementById("total").innerHTML = total;
}
function checkout() {
    alert("order placed successfully \n total:$" + total);
    alert("thankyou for purchasing.... Have a nice day")
}