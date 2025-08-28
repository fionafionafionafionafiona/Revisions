var menuBurger = document.querySelector(".menu-burger");
var menuNav = document.querySelector(".menu-nav");

var toggleMenu = function toggleMenu() {
  menuNav.classList.toggle("is-active");
};

menuBurger.addEventListener("click", toggleMenu);
