// main.js - Common JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Mobile Navigation
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");

  if (burger) {
    burger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      burger.classList.toggle("toggle");
    });
  }

  // Header Scroll Effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".testimonial-card");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  let currentIndex = 0;

  // Show initial card
  showCard(currentIndex);

  // Next button click
  nextBtn.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % cards.length;
    showCard(currentIndex);
  });

  // Previous button click
  prevBtn.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    showCard(currentIndex);
  });

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      currentIndex = index;
      showCard(currentIndex);
    });
  });

  // Function to show specific card
  function showCard(index) {
    // Hide all cards
    cards.forEach((card) => {
      card.classList.remove("active");
    });

    // Show selected card
    cards[index].classList.add("active");

    // Update dots
    dots.forEach((dot) => {
      dot.classList.remove("active");
    });
    dots[index].classList.add("active");
  }

  // Auto-rotate every 5 seconds
  setInterval(function () {
    currentIndex = (currentIndex + 1) % cards.length;
    showCard(currentIndex);
  }, 5000);
});
