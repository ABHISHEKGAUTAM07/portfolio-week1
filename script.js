const img = document.getElementById("img");

img.addEventListener("mouseenter", () => {
  img.src = "./abhi 3.jpg"; // Replace with alternate image
});

img.addEventListener("mouseleave", () => {
  img.src = "./abhi2.jpg";
});

const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('show');
});

