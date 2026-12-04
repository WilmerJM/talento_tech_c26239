const menuBtn = document.querySelector("#main-menu-btn");
const menu = document.querySelector("#main-menu");
const closeMenu = document.querySelector("#close-menu-btn");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("menu-closed");
});

closeMenu.addEventListener("click", () => {
    menu.classList.toggle("menu-closed");
});