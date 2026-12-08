// =====================================================
// resume.js — code for the RESUME page only
//   1. Fill the skill bars
//   2. Experience filter buttons
//   3. Print button
// =====================================================


// ---------- 1. Fill the skill bars ----------

// Each skill has data-level="75" in the HTML.
// We set the bar's width to that number, like 75%.
const skills = document.querySelectorAll(".skill");

for (const skill of skills) {
  const level = skill.dataset.level;
  const bar = skill.querySelector(".skill-fill");
  bar.style.width = level + "%";
}


// ---------- 2. Experience filter buttons ----------

const filterButtons = document.querySelectorAll(".filter-btn");
const jobs = document.querySelectorAll(".timeline-item");

for (const button of filterButtons) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;   // for example "healthcare"

    // Make only the clicked button pink
    for (const otherButton of filterButtons) {
      otherButton.classList.remove("active");
    }
    button.classList.add("active");

    // Show the jobs that match, hide the others
    for (const job of jobs) {
      if (chosen === "all" || job.dataset.category.includes(chosen)) {
        job.style.display = "";        // show
      } else {
        job.style.display = "none";    // hide
      }
    }
  });
}


// ---------- 3. Print button ----------

const printButton = document.getElementById("print-btn");

printButton.addEventListener("click", function () {
  window.print();   // opens the browser's print window
});
