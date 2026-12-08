// =====================================================
// main.js — code used on EVERY page
//   1. Dark mode button
//   2. Phone menu (☰) button
//   3. Back-to-top button
// =====================================================


// ---------- 1. Dark mode button ----------

const themeButton = document.getElementById("theme-toggle");
const page = document.documentElement;   // the <html> tag

// When the page opens, use the theme saved from last time
if (localStorage.getItem("theme") === "dark") {
  page.setAttribute("data-theme", "dark");
  themeButton.textContent = "☀";
}

// When the button is clicked, switch between light and dark
themeButton.addEventListener("click", function () {
  if (page.getAttribute("data-theme") === "dark") {
    page.setAttribute("data-theme", "light");
    themeButton.textContent = "☾";
    localStorage.setItem("theme", "light");
  } else {
    page.setAttribute("data-theme", "dark");
    themeButton.textContent = "☀";
    localStorage.setItem("theme", "dark");
  }
});


// ---------- 2. Phone menu (☰) button ----------

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Show or hide the menu when ☰ is tapped
menuButton.addEventListener("click", function () {
  navLinks.classList.toggle("open");

  // Tell the button if the menu is open (the CSS turns ☰ into ✕)
  const isOpen = navLinks.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});


// ---------- 3. Back-to-top button ----------

const topButton = document.querySelector(".back-to-top");

// Show the button after scrolling down 500 pixels
window.addEventListener("scroll", function () {
  if (window.scrollY > 500) {
    topButton.classList.add("show");
  } else {
    topButton.classList.remove("show");
  }
});

// Scroll back to the top when it is clicked
topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
