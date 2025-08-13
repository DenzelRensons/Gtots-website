document.addEventListener("DOMContentLoaded", function () {
  // Tab functionality for curriculum sections
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons and contents
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      // Add active class to clicked button
      button.classList.add("active");

      // Show corresponding content
      const tabId = button.getAttribute("data-tab");
      const tabContent = document.getElementById(tabId);
      tabContent.classList.add("active");
    });
  });

  // Animate achievement cards when they come into view
  const achievementCards = document.querySelectorAll(".achievement-card");

  const animateOnScroll = () => {
    achievementCards.forEach((card) => {
      const cardPosition = card.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (cardPosition < screenPosition) {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }
    });
  };

  // Set initial state for animation
  achievementCards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "all 0.5s ease";
  });

  // Run on load and scroll
  animateOnScroll();
  window.addEventListener("scroll", animateOnScroll);
});
