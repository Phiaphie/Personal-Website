/* ==========================================================
   resume.js — resume page only
   - Animate the skill bars when they scroll into view
   - Filter the experience timeline by category
   - Print / save as PDF button
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  animateSkillBars();
  setUpExperienceFilter();
  setUpPrintButton();
});

function animateSkillBars() {
  const skills = document.querySelectorAll(".skill");

  const fill = (skill) => {
    const level = skill.dataset.level;
    skill.querySelector(".skill-fill").style.width = `${level}%`;
  };

  if (!("IntersectionObserver" in window)) {
    skills.forEach(fill);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        fill(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  skills.forEach((skill) => observer.observe(skill));
}

function setUpExperienceFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".timeline-item");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      // Move the "active" style to the clicked button
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      // Show items whose category list includes the filter
      items.forEach((item) => {
        const categories = item.dataset.category.split(" ");
        const show = filter === "all" || categories.includes(filter);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });
}

function setUpPrintButton() {
  const button = document.querySelector("#print-btn");
  if (button) button.addEventListener("click", () => window.print());
}
