const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("nav--open");

  const isOpen = nav.classList.contains("nav--open");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("nav--open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
