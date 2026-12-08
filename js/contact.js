// =====================================================
// contact.js — code for the HOME page only
//   1. Changing word in the intro ("I build things with ___")
//   2. Character counter for the message box
//   3. Checking the contact form before it is sent
// =====================================================


// ---------- 1. Changing word in the intro ----------

const changingWord = document.getElementById("typed");
const words = ["HTML", "CSS", "JavaScript", "C++", "SQL"];
let wordNumber = 0;

// Every 1.5 seconds, show the next word in the list
setInterval(function () {
  wordNumber = wordNumber + 1;

  // After the last word, go back to the first one
  if (wordNumber === words.length) {
    wordNumber = 0;
  }

  changingWord.textContent = words[wordNumber];
}, 1500);


// ---------- 2. Character counter ----------

const messageBox = document.getElementById("message");
const counter = document.getElementById("char-count");

// Every time a key is typed, update "0 / 500"
messageBox.addEventListener("input", function () {
  counter.textContent = messageBox.value.length + " / 500";
});


// ---------- 3. Checking the contact form ----------

const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");

// Shows a red message under one box
function showError(boxId, message) {
  const box = document.getElementById(boxId);
  const field = box.parentElement;                 // the <div class="field"> around it
  field.classList.add("invalid");                  // red border (see style.css)
  field.querySelector(".error-msg").textContent = message;
}

// Removes the red message under one box
function clearError(boxId) {
  const box = document.getElementById(boxId);
  const field = box.parentElement;
  field.classList.remove("invalid");
  field.querySelector(".error-msg").textContent = "";
}

form.addEventListener("submit", function (event) {
  // Stop the page from reloading so we can check the form first
  event.preventDefault();

  // Get what the person typed (trim removes extra spaces)
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const reason = document.getElementById("reason").value;
  const message = document.getElementById("message").value.trim();

  let formIsOk = true;

  // Check the name
  if (name === "") {
    showError("name", "Please enter your name.");
    formIsOk = false;
  } else {
    clearError("name");
  }

  // Check the email (it needs an @ and a dot)
  if (email.includes("@") && email.includes(".")) {
    clearError("email");
  } else {
    showError("email", "Please enter a valid email.");
    formIsOk = false;
  }

  // Check that a reason was picked
  if (reason === "") {
    showError("reason", "Please choose a reason.");
    formIsOk = false;
  } else {
    clearError("reason");
  }

  // Check the message length
  if (message.length < 10) {
    showError("message", "Your message needs at least 10 characters.");
    formIsOk = false;
  } else {
    clearError("message");
  }

  // If everything is OK, say thank you and empty the form
  if (formIsOk) {
    statusMessage.textContent = "Thanks, " + name + "! This form is a demo, so please email me at sophiavcastro15@gmail.com.";
    statusMessage.hidden = false;
    form.reset();
    counter.textContent = "0 / 500";
  } else {
    statusMessage.hidden = true;
  }
});
