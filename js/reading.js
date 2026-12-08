// =====================================================
// reading.js — code for the READING (bookshelf) page only
//   1. ‹ › arrow buttons
//   2. Flip a book when it is clicked
//   3. Genre filter buttons
//   4. Show real cover pictures (if they are in images/books)
// =====================================================


// ---------- 1. Arrow buttons ----------

const shelf = document.getElementById("shelf");
const leftArrow = document.getElementById("shelf-prev");
const rightArrow = document.getElementById("shelf-next");

// Move the row of books 300 pixels left or right
leftArrow.addEventListener("click", function () {
  shelf.scrollBy({ left: -300, behavior: "smooth" });
});

rightArrow.addEventListener("click", function () {
  shelf.scrollBy({ left: 300, behavior: "smooth" });
});


// ---------- 2. Flip a book ----------

const books = document.querySelectorAll(".poster");

for (const book of books) {
  book.addEventListener("click", function () {
    // The "flipped" class turns the card around (see reading.css)
    book.classList.toggle("flipped");
  });
}


// ---------- 3. Genre filter buttons ----------

const genreButtons = document.querySelectorAll(".filter-btn");
const slots = document.querySelectorAll(".poster-slot");

for (const button of genreButtons) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;   // for example "romance"

    // Make only the clicked button pink
    for (const otherButton of genreButtons) {
      otherButton.classList.remove("active");
    }
    button.classList.add("active");

    // Show the books in that genre, hide the others
    for (const slot of slots) {
      if (chosen === "all" || slot.dataset.genre === chosen) {
        slot.style.display = "";
      } else {
        slot.style.display = "none";
      }
    }

    // Go back to the start of the row
    shelf.scrollLeft = 0;
  });
}


// ---------- 4. Real cover pictures ----------

// Each book has data-cover="images/books/name.jpg".
// If that picture exists, it is shown on the front of the book.
// If it does not exist yet, the drawn poster stays.
for (const book of books) {
  const picture = document.createElement("img");
  picture.className = "poster-cover";
  picture.alt = "";

  // "load" only happens if the picture file really exists
  picture.addEventListener("load", function () {
    book.querySelector(".poster-front").prepend(picture);
    book.classList.add("has-cover");
  });

  picture.src = book.dataset.cover;
}
