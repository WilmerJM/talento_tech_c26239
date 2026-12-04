function showCart() {

    const cart = getCart();

    const cartList = document.querySelector('#cart-list');
    const totalAmount = document.querySelector('#total-amount');

    if (cart.length === 0) {
        cartList.innerHTML = `<p class="carrito-vacio">Carrito vacío. <a href="index.html">Ver productos</a></p>`;
        totalAmount.textContent = format(0);
        return;
    }

    cartList.innerHTML = "";

    cart.forEach(product => {

        cartList.innerHTML += `
        <div>
        <span class="">${product.title}</span>
        <span>x ${product.quantity}</span>
        <span class="">${format(product.price * product.quantity)}</span>
        <svg class="ml-1 cursor-pointer inline" onclick="deleteProductFromLists(${product.id})" xmlns="http://www.w3.org/2000/svg" width="24" height="24"  
                    fill="currentColor" viewBox="0 0 24 24" >
                    <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
                    <path d="M17 6V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v2H2v2h2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8h2V6zM9 4h6v2H9zM6 20V8h12v12z"></path><path d="M9 10h2v8H9zm4 0h2v8h-2z"></path>
        </svg>
        </div>
        `
    });

    totalAmount.textContent = format(getFinalPrice());
}

function deleteProductFromLists(id) {
    deleteProduct(id);
    showCart();
}

function checkout() {
    const name = document.querySelector('#nombre');
    const email = document.querySelector('#email');

    if (getCart().length === 0) {
        Swal.fire({
            icon: "warning",
            title: "Carrito vacío",
            text: "No hay productos en el carrito."
        });
        return;
    }

    if (name.value === "" || email.value === "") {
    Swal.fire({
      icon: "error",
      title: "Faltan datos",
      text: "Completá tu nombre y tu email."
    });
    return;
  }
  const finalPrice = getFinalPrice();
  deleteCart();

  Swal.fire({
    icon: "success",
    title: "¡Gracias por tu compra, " + name.value + "!",
    text: "Total pagado: " + format(finalPrice),
    confirmButtonText: "Volver a la tienda",
    confirmButtonColor: "#2F8F83"
  }).then(function () {
    // .then se ejecuta cuando el usuario cierra el cartel
    window.location.href = "../../index.html";
  });
}

showCart();