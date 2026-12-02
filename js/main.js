/* ==========================================================
   main.js — shared behaviour for every page
   - Mobile menu toggle
   - Highlight the current page in the nav
   - Light / dark theme (remembered with localStorage)
   - Back-to-top button
   - Scroll reveal animation
   - Cheat sheet search filter + copy buttons
   - Footer year
   ========================================================== */

/* ---------- Theme (runs right away to avoid a flash) ---------- */
const THEME_KEY = "sc-theme";

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null; // storage can be blocked in some browsers
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const button = document.querySelector("#theme-toggle");
  if (button) {
    button.textContent = theme === "dark" ? "☀" : "☾";
    button.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }
}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(getSavedTheme() || (prefersDark ? "dark" : "light"));

/* ---------- Everything that needs the page to be loaded ---------- */
document.addEventListener("DOMContentLoaded", () => {
  setUpThemeToggle();
  setUpMobileMenu();
  highlightCurrentPage();
  setUpBackToTop();
  setUpReveal();
  setUpCheatSheetSearch();
  addCopyButtons();
  setFooterYear();
});

function setUpThemeToggle() {
  const button = document.querySelector("#theme-toggle");
  if (!button) return;

  applyTheme(document.documentElement.getAttribute("data-theme"));

  button.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (error) {
      /* ignore — theme still changes for this visit */
    }
  });
}

function setUpMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  const closeMenu = () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after picking a link, pressing Escape, or clicking outside
  links.addEventListener("click", (event) => {
    if (event.target.tagName === "A") closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav")) closeMenu();
  });
}

function highlightCurrentPage() {
  let currentFile = window.location.pathname.split("/").pop();
  if (currentFile === "") currentFile = "index.html";

  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentFile) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

function setUpBackToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("show", window.scrollY > 500);
  });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setUpReveal() {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- Cheat sheets: live search ---------- */
function setUpCheatSheetSearch() {
  const input = document.querySelector("#sheet-search");
  if (!input) return;

  const cards = document.querySelectorAll(".sheet-card");
  const groups = document.querySelectorAll(".sheet-group");
  const counter = document.querySelector(".result-count");
  const noResults = document.querySelector(".no-results");

  const updateCount = (shown) => {
    if (counter) counter.textContent = `${shown} of ${cards.length} entries`;
  };

  updateCount(cards.length);

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    let shown = 0;

    cards.forEach((card) => {
      const text = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
      const match = text.includes(query);
      card.classList.toggle("is-hidden", !match);
      if (match) shown++;
    });

    // Hide a whole group when none of its cards match
    groups.forEach((group) => {
      const visible = group.querySelectorAll(".sheet-card:not(.is-hidden)").length;
      group.hidden = visible === 0;
    });

    updateCount(shown);
    if (noResults) noResults.classList.toggle("show", shown === 0);
  });

  // Press "/" anywhere to jump to the search box
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement !== input) {
      event.preventDefault();
      input.focus();
    }
  });
}

/* ---------- Cheat sheets: copy-to-clipboard ---------- */
function addCopyButtons() {
  document.querySelectorAll(".code-block").forEach((block) => {
    const code = block.querySelector("pre");
    if (!code) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code to clipboard");

    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        button.textContent = "Copied!";
        button.classList.add("copied");
      } catch (error) {
        button.textContent = "Press Ctrl+C";
      }
      setTimeout(() => {
        button.textContent = "Copy";
        button.classList.remove("copied");
      }, 1800);
    });

    block.appendChild(button);
  });
}

function setFooterYear() {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
}
