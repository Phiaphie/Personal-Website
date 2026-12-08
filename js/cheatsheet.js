// =====================================================
// cheatsheet.js — code for the 3 CHEAT SHEET pages
//   1. Search box
//   2. Copy buttons
// =====================================================


// ---------- 1. Search box ----------

const searchBox = document.getElementById("sheet-search");
const cards = document.querySelectorAll(".sheet-card");

// Every time a letter is typed, show only the cards that contain it
searchBox.addEventListener("input", function () {
  const word = searchBox.value.toLowerCase();

  for (const card of cards) {
    const cardText = card.textContent.toLowerCase();

    if (cardText.includes(word)) {
      card.style.display = "";       // show the card
    } else {
      card.style.display = "none";   // hide the card
    }
  }
});


// ---------- 2. Copy buttons ----------

const copyButtons = document.querySelectorAll(".copy-btn");

for (const button of copyButtons) {
  button.addEventListener("click", function () {
    // Find the code that is in the same box as this button
    const code = button.parentElement.querySelector("pre").innerText;

    // Put the code on the clipboard, then change the button text
    navigator.clipboard.writeText(code);
    button.textContent = "Copied!";
  });
}
