function addTocart(productname, price ){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];


let existingproduct = cart.find((item) => item.productname === productname);
if (existingproduct) {
    existingproduct.quantity += 1;
}
else {
    cart.push({ productname,  price, quantity: 1 });
}
{
localStorage.setItem("cart", JSON.stringify(cart));
alert(`${productname}) se añadio al carrito de compras.`)
}
}

function removeFromCart(productname){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

const newcart = cart.filter(item => item.productname !== productname);


localStorage.setItem("cart", JSON.stringify(newcart));

window.location.reload();
}

function clearCart(){
    localStorage.removeItem("cart");

    window.location.reload();
}

if (window.location.pathname.endsWith("cart.html")) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartContainer = document.getElementById("cart");
    const totalcontainer = document.getElementById("total");
    
    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>El carrito de compras está vacío.</p>";
    }

    else {
        let total = 0 
        cart.forEach(item  => {

            const itemContainer = document.createElement("div");
            itemContainer.className = "cart-item";



            const itemtext = document.createElement("span");
            itemtext.textContent =  `${item.productname} (${item.price}) x${item.quantity}- $${item.price * item.quantity}`;


            const removeButtom = document.createElement("button");
            removeButtom.textContent = "Eliminar";


            removeButtom.onclick = () => removeFromCart (item.productname);


            itemContainer.appendChild(itemtext);
            itemContainer.appendChild(removeButtom);

            cartContainer.appendChild(itemContainer);

            total += (item.price * item.quantity);

        });
        totalcontainer.textContent = total ;


        if (cart.length > 0 ) {
            const clearButtom = document.createElement ("button");
            clearButtom.textContent = "Vaciar Carrito";
            clearButtom.onclick = () => clearCart();
            clearButtom.style.marginTop = "20px";
            cartContainer.appendChild(clearButtom);






        }

    }





}

