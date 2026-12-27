const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
  navLinks.classList.toggle("show");
});

document.querySelectorAll("#navLinks a").forEach(function(link) {
  link.addEventListener("click", function() {
    navLinks.classList.remove("show");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

const headline = document.querySelector(".hero-content h1");

headline.addEventListener("mousemove", function(event) {
  const rect = headline.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  headline.style.textShadow =
    `${x / 30}px ${y / 30}px 10px rgba(69, 214, 160, 0.4)`;
});

headline.addEventListener("mouseleave", function() {
  headline.style.textShadow = "none";
});
