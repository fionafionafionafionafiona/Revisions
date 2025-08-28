var menuBurger = document.querySelector(".menu-burger");
var menuMobileToggle = document.querySelector(".menu-mobile-toggle");

var toggleMenu = function toggleMenu() {
  menuMobileToggle.classList.toggle("is-active");
};

menuBurger.addEventListener("click", toggleMenu);
