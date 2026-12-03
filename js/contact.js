/* ==========================================================
   contact.js — home page only
   - Typing effect in the hero
   - Contact form validation
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  startTypingEffect();
  setUpContactForm();
});

/* ---------- Typing effect ---------- */
function startTypingEffect() {
  const target = document.querySelector("#typed");
  if (!target) return;

  const words = ["HTML", "CSS", "JavaScript", "C++", "SQL"];
  let wordIndex = 0;
  let letterIndex = words[0].length;
  let deleting = true;

  function tick() {
    const word = words[wordIndex];

    if (deleting) {
      letterIndex--;
    } else {
      letterIndex++;
    }

    target.textContent = word.slice(0, letterIndex);

    let delay = deleting ? 70 : 120;

    if (!deleting && letterIndex === word.length) {
      deleting = true;
      delay = 1600; // pause on the full word
    } else if (deleting && letterIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 300;
    }

    setTimeout(tick, delay);
  }

  setTimeout(tick, 1600);
}

/* ---------- Contact form ---------- */
function setUpContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const message = form.querySelector("#message");
  const charCount = form.querySelector("#char-count");
  const status = form.querySelector("#form-status");

  // Live character counter
  message.addEventListener("input", () => {
    charCount.textContent = `${message.value.length} / ${message.maxLength}`;
  });

  // Re-check a field as soon as the user leaves it
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = form.querySelectorAll("input, select, textarea");
    let allValid = true;
    fields.forEach((field) => {
      if (!validateField(field)) allValid = false;
    });

    if (!allValid) {
      status.hidden = true;
      form.querySelector(".invalid input, .invalid select, .invalid textarea").focus();
      return;
    }

    const firstName = form.name.value.trim().split(" ")[0];
    status.textContent = `Thanks, ${firstName}! This form is a demo with no server yet, so please email me at sophiavcastro15@gmail.com and I'll reply soon.`;
    status.hidden = false;
    form.reset();
    charCount.textContent = `0 / ${message.maxLength}`;
  });
}

/**
 * Checks one form field and shows an error under it.
 * Returns true when the field is valid.
 */
function validateField(field) {
  const wrapper = field.closest(".field");
  const errorBox = wrapper.querySelector(".error-msg");
  const value = field.value.trim();
  let error = "";

  if (field.required && value === "") {
    error = "This field is required.";
  } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = "Please enter a valid email address.";
  } else if (field.id === "name" && value.length < 2) {
    error = "Please enter at least 2 characters.";
  } else if (field.id === "message" && value.length < 10) {
    error = "Your message should be at least 10 characters.";
  }

  wrapper.classList.toggle("invalid", error !== "");
  field.setAttribute("aria-invalid", String(error !== ""));
  errorBox.textContent = error;
  return error === "";
}
