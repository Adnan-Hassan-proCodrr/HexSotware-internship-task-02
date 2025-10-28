const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("header nav");
const icon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
  if (nav.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
});
