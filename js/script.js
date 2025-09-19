// Simple fade-in animation for elements
document.addEventListener("DOMContentLoaded", function () {
  const fadeElems = document.querySelectorAll(".fade-in");

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  fadeElems.forEach((elem) => {
    fadeObserver.observe(elem);
  });
});

// Fade-in animation
document.addEventListener("DOMContentLoaded", function () {
  const fadeElems = document.querySelectorAll(".fade-in");
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible"));
  }, { threshold: 0.15 });
  fadeElems.forEach((elem) => fadeObserver.observe(elem));
});

// Form validation + submission
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const inputs = form.querySelectorAll("input, textarea");

  const patterns = {
    name: /^[a-zA-Z\s]{2,50}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    business: /^[a-zA-Z0-9\s\-&',.]{0,100}$/,
    message: /^[\s\S]{10,1000}$/
  };

  const errorMessages = {
    name: "Please enter a valid name (2-50 characters, letters and spaces only)",
    email: "Please enter a valid email address",
    business: "Business name can only contain letters, numbers, spaces, and basic punctuation",
    message: "Please enter a message between 10 and 1000 characters"
  };

  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => clearError(input));
  });

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    let isValid = true;
    inputs.forEach((input) => !validateField(input) && (isValid = false));

    if (!isValid) {
      showFormError();
      form.classList.add("shake");
      setTimeout(() => form.classList.remove("shake"), 500);
      return;
    }

    await submitForm();
  });

  function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}-error`);

    clearError(field);

    if (field.hasAttribute("required") && value === "") {
      return showError(field, errorElement, "This field is required");
    }

    if (!field.hasAttribute("required") && value === "") return true;

    if (!patterns[fieldName].test(value)) {
      return showError(field, errorElement, errorMessages[fieldName]);
    }

    field.classList.add("border-green-500");
    return true;
  }

  function showError(field, errorElement, message) {
    field.classList.remove("border-stone", "border-green-500");
    field.classList.add("border-red-500");
    errorElement.textContent = message;
    return false;
  }

  function clearError(field) {
    const errorElement = document.getElementById(`${field.name}-error`);
    field.classList.remove("border-red-500", "border-green-500");
    field.classList.add("border-stone");
    errorElement.textContent = "";
    document.getElementById("form-error").classList.add("hidden");
  }

  function showFormError() {
    document.getElementById("form-error").classList.remove("hidden");
    document.getElementById("form-success").classList.add("hidden");
  }

  async function submitForm() {
    const submitButton = form.querySelector('button[type="submit"]');
    const btnText = submitButton.querySelector(".btn-text");
    const loader = submitButton.querySelector(".loader");

    submitButton.disabled = true;
    btnText.textContent = "Sending...";
    loader.classList.remove("hidden");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          business: form.business.value,
          message: form.message.value,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        document.getElementById("form-success").classList.remove("hidden");
        document.getElementById("form-error").classList.add("hidden");
        form.reset();
        inputs.forEach((input) => input.classList.remove("border-green-500", "border-red-500"));
      } else throw new Error("Failed to send");
    } catch (err) {
      showFormError();
    } finally {
      submitButton.disabled = false;
      btnText.textContent = "Send Message";
      loader.classList.add("hidden");
    }
  }
});
