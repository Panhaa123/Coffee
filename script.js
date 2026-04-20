const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);

  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });
});