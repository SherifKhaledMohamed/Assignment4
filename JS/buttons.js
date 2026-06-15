const menuBtn = document.querySelector(".menu-sm");
const mobileMenu = document.getElementById("mobilemenu");
const overlay = document.getElementById("menu-overlay");
const exitmenuBtn = document.querySelector(".exit-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("open");
  overlay.classList.add("open");
});
exitmenuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
  overlay.classList.remove("open");
});
