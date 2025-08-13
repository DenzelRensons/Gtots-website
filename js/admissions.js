document.addEventListener("DOMContentLoaded", function () {
  const admissionForm = document.getElementById("admissionForm");

  // Form submission handler
  admissionForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validate form
    if (validateForm()) {
      // In a real implementation, you would send the form data to your server
      alert("Application submitted successfully! We will contact you shortly.");
      admissionForm.reset();

      // Scroll to top
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  });

  // Calculate total paid when checkboxes are clicked
  const paymentCheckboxes = document.querySelectorAll(
    '.payment-checklist input[type="checkbox"]'
  );
  const totalPaidInput = document.getElementById("totalPaid");

  paymentCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", calculateTotalPaid);
  });

  function calculateTotalPaid() {
    let total = 0;

    // Admission fee
    if (document.querySelector('input[name="admissionPaid"]:checked')) {
      total += 1000;
    }

    // Development fee (only for new parents)
    const isNewParent = document.querySelector(
      'input[name="parentType"][value="new"]:checked'
    );
    if (
      isNewParent &&
      document.querySelector('input[name="developmentPaid"]:checked')
    ) {
      total += 3000;
    }

    // Assessment fee (only for new parents)
    if (
      isNewParent &&
      document.querySelector('input[name="assessmentPaid"]:checked')
    ) {
      total += 1000;
    }

    // Feeding program
    if (document.querySelector('input[name="feedingPaid"]:checked')) {
      total += 3900;
    }

    totalPaidInput.value = total;
  }

  // Form validation
  function validateForm() {
    let isValid = true;

    // Check required fields
    const requiredFields = admissionForm.querySelectorAll("[required]");
    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        isValid = false;
        field.style.borderColor = "red";

        // Add error message
        if (
          !field.nextElementSibling ||
          !field.nextElementSibling.classList.contains("error-message")
        ) {
          const errorMsg = document.createElement("div");
          errorMsg.className = "error-message";
          errorMsg.style.color = "red";
          errorMsg.style.fontSize = "0.8rem";
          errorMsg.style.marginTop = "5px";
          errorMsg.textContent = "This field is required";
          field.parentNode.insertBefore(errorMsg, field.nextSibling);
        }
      } else {
        field.style.borderColor = "#ddd";

        // Remove error message if exists
        if (
          field.nextElementSibling &&
          field.nextElementSibling.classList.contains("error-message")
        ) {
          field.nextElementSibling.remove();
        }
      }
    });

    // Validate email format if provided
    const emailField = document.getElementById("email");
    if (
      emailField.value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)
    ) {
      isValid = false;
      emailField.style.borderColor = "red";

      if (
        !emailField.nextElementSibling ||
        !emailField.nextElementSibling.classList.contains("error-message")
      ) {
        const errorMsg = document.createElement("div");
        errorMsg.className = "error-message";
        errorMsg.style.color = "red";
        errorMsg.style.fontSize = "0.8rem";
        errorMsg.style.marginTop = "5px";
        errorMsg.textContent = "Please enter a valid email address";
        emailField.parentNode.insertBefore(errorMsg, emailField.nextSibling);
      }
    }

    return isValid;
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: "smooth",
        });
      }
    });
  });
});
