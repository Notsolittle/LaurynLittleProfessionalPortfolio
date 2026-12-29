// ===== Mobile nav menu (every page) =====
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });
}

// ===== Homepage slideshow =====
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".slide-btn.prev");
const nextBtn = document.querySelector(".slide-btn.next");
const counter = document.querySelector(".slide-counter");
let current = 0;

function showSlide(index) {
  slides[current].classList.remove("active");
  current = (index + slides.length) % slides.length; // loops back around
  slides[current].classList.add("active");
  counter.textContent = `${current + 1} of ${slides.length}`;
}

if (slides.length > 0) {
  prevBtn.addEventListener("click", () => showSlide(current - 1));
  nextBtn.addEventListener("click", () => showSlide(current + 1));
}
