function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

// WhatsApp button
document.querySelector(".wa").addEventListener("click", () => {
  window.open("https://wa.me/628xxxxxxxxx", "_blank");
});
const fadeElements = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

fadeElements.forEach(el => observer.observe(el));

// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

// WhatsApp
document.querySelector(".wa").addEventListener("click", () => {
  window.open("https://wa.me/628xxxxxxxxx", "_blank");
});
