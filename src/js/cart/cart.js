

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart',JSON.stringify(cart));
    updateCounter();
}

function addProduct(id) {
    const cart = getCart();
    
    const product = products.find( product => product.id === id);
    
    const productExists = cart.find( product => product.id === id);

    productExists ? productExists.quantity += 1 : cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        quantity: 1
    });

    saveCart(cart);

    Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Agregaste " + product.title,
        showConfirmButton: false,
        timer: 1500
    });
}

function deleteProduct(id) {
    const cart = getCart();

    const newCart = cart.filter(product => product.id !== id);
    saveCart(newCart);
}

function deleteCart() {
    saveCart([]);
}

function countProducts() {
    const cart = getCart();
    let totalProducts = 0;

    cart.forEach(product => {
        totalProducts += product.quantity; 
    });
    return totalProducts;
}

function updateCounter() {
    const counters = document.querySelectorAll('.cart');
    counters.forEach(element => {
        element.textContent = countProducts();
    })
}

function format(amount) {
    return "$" + amount.toLocaleString("es-AR");
}

function getFinalPrice() {
    const cart = getCart();
    let finalPrice = 0;

    cart.forEach( product => {
        finalPrice += product.price * product.quantity;
    });
    return finalPrice;
}

updateCounter();

