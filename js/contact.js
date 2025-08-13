document.addEventListener("DOMContentLoaded", function () {
  // Form validation and submission
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form values
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      // Simple validation
      if (name === "" || email === "" || message === "") {
        alert("Please fill in all required fields");
        return;
      }

      if (!validateEmail(email)) {
        alert("Please enter a valid email address");
        return;
      }

      // Here you would typically send the form data to a server
      // For now, we'll just show a success message
      alert(
        `Thank you, ${name}! Your message has been sent. We'll contact you soon.`
      );
      contactForm.reset();
    });
  }

  // Email validation helper function
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // FAQ accordion functionality
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;
      const isActive = question.classList.contains("active");

      // Close all other FAQs
      faqQuestions.forEach((q) => {
        q.classList.remove("active");
        q.nextElementSibling.classList.remove("active");
      });

      // Toggle current FAQ if it wasn't active
      if (!isActive) {
        question.classList.add("active");
        answer.classList.add("active");
      }
    });
  });

  // Initialize map with marker
  initMap();
});

function initMap() {
  // This function would initialize a Google Map with a marker
  // For now, we'll just log to console since we're using an iframe
  console.log("Map initialization would happen here");

  // In a real implementation, you might use the Google Maps API:
  /*
    const schoolLocation = { lat: 0.2823, lng: 34.7575 };
    const map = new google.maps.Map(document.querySelector('.map'), {
        zoom: 15,
        center: schoolLocation
    });
    new google.maps.Marker({
        position: schoolLocation,
        map: map,
        title: 'Golden Tots School'
    });
    */
}
