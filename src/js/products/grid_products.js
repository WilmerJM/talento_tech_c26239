function renderGridProducts() {
    const grid = document.querySelector("#grid-products");

    grid.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        const product = products[i];

        grid.innerHTML += `
            <article class="border border-brand-l-bordes dark:border-brand-d-acento-primario rounded-tr-md rounded-tl-md hover:-translate-y-1.25 transition-transform">
                <div>
                    <img src=${product.img} class="rounded-tr-md rounded-tl-md" alt="" srcset="">
                </div>
                <div class="lg:text-[16px] text-sm font-brand-paragraph-1 text-brand-l-texto-primario dark:text-brand-d-acento-primario flex flex-col *:pl-1 gap-1 pb-1.5">
                    <h3 class="font-brand-title-1 text-center font-semibold pt-1">${product.title}</h3>
                    <span>${format(product.price)}</span>
                    <span>${product.cash}</span>
                    <button onclick="addProduct(${product.id})" class="cursor-pointer bg-green-800 dark:bg-lime-800 py-1 w-[80%] mx-auto rounded-sm text-brand-l-bordes dark:text-brand-d-texto-primario font-semibold active:scale-99">Añadir al Carrito</button>
                </div>
            </article>
        `
    }
}

renderGridProducts();