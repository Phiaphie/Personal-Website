/* ==========================================================
   js-demos.js — JavaScript cheat sheet only
   Each "▶ Run example" button has a data-demo name.
   The matching function below runs the example and returns
   the text to show in the green output box.
   ========================================================== */

const demos = {
  variables() {
    const name = "Sophia";
    let age = 26;
    age = age + 1;
    return `name = "${name}", age = ${age}`;
  },

  types() {
    return [
      `typeof "hi"      → ${typeof "hi"}`,
      `typeof 42        → ${typeof 42}`,
      `typeof true      → ${typeof true}`,
      `typeof [1, 2]    → ${typeof [1, 2]}`,
      `typeof undefined → ${typeof undefined}`,
    ].join("\n");
  },

  template() {
    const city = "Calgary";
    return `I live in ${city}!`;
  },

  operators() {
    return [
      `5 === "5"     → ${5 === "5"}`,
      `5 == "5"      → ${5 == "5"}`,
      `10 % 3        → ${10 % 3}`,
      `true && false → ${true && false}`,
      `true || false → ${true || false}`,
    ].join("\n");
  },

  ifelse() {
    const grade = Math.floor(Math.random() * 41) + 60; // 60–100
    let result;
    if (grade >= 90) {
      result = "A";
    } else if (grade >= 80) {
      result = "B";
    } else {
      result = "Keep going!";
    }
    return `Random grade: ${grade} → ${result}`;
  },

  ternary() {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : "Good afternoon";
    return `It's ${hour}:00 → "${greeting}"`;
  },

  loops() {
    const lines = [];
    for (let i = 1; i <= 3; i++) {
      lines.push(`Count: ${i}`);
    }
    for (const lang of ["HTML", "CSS", "JS"]) {
      lines.push(lang);
    }
    return lines.join("\n");
  },

  functionDecl() {
    function add(a, b) {
      return a + b;
    }
    return `add(2, 3) → ${add(2, 3)}`;
  },

  arrow() {
    const square = (n) => n * n;
    const greet = (name = "friend") => `Hi, ${name}!`;
    return `square(4) → ${square(4)}\ngreet() → "${greet()}"\ngreet("Sophia") → "${greet("Sophia")}"`;
  },

  arrays() {
    const skills = ["HTML", "CSS"];
    skills.push("JavaScript");
    return `skills → [${skills.join(", ")}]\nskills[0] → ${skills[0]}\nlength → ${skills.length}\nincludes("CSS") → ${skills.includes("CSS")}`;
  },

  mapFilter() {
    const nums = [1, 2, 3, 4, 5, 6];
    const doubled = nums.map((n) => n * 2);
    const evens = nums.filter((n) => n % 2 === 0);
    return `doubled → [${doubled}]\nevens   → [${evens}]`;
  },

  objects() {
    const student = { name: "Sophia", school: "Bow Valley College", courses: 5 };
    student.courses += 1;
    return `student.name → ${student.name}\nstudent.courses → ${student.courses}`;
  },

  json() {
    const text = JSON.stringify({ theme: "dark" });
    const obj = JSON.parse(text);
    return `stringify → ${text}\nparse → obj.theme = "${obj.theme}"`;
  },

  select() {
    const title = document.querySelector("h1");
    const cards = document.querySelectorAll(".sheet-card");
    return `h1 text → "${title.textContent}"\nNumber of cheat sheet cards on this page → ${cards.length}`;
  },

  changeDom(button) {
    // Changes the card that holds this button
    const card = button.closest(".sheet-card");
    const heading = card.querySelector("h3");
    const changed = card.classList.toggle("demo-changed");
    heading.textContent = changed ? "Changed by JavaScript! ✨" : "Changing content & style";
    card.style.borderColor = changed ? "var(--accent)" : "";
    return changed ? "The title and border of this card changed. Click again to undo." : "Back to normal.";
  },

  events(button) {
    const count = Number(button.dataset.clicks || 0) + 1;
    button.dataset.clicks = count;
    button.textContent = `▶ Clicked ${count} time${count === 1 ? "" : "s"}`;
    return `The click event fired ${count} time${count === 1 ? "" : "s"}.`;
  },

  create(button) {
    const card = button.closest(".sheet-card");
    let list = card.querySelector(".demo-list");
    if (!list) {
      list = document.createElement("ul");
      list.className = "demo-list";
      card.querySelector(".sheet-card-body").appendChild(list);
    }
    const li = document.createElement("li");
    li.textContent = `New item #${list.children.length + 1}`;
    list.appendChild(li);
    return `Added an <li> to this card. There are now ${list.children.length} items.`;
  },

  storage() {
    try {
      const visits = Number(localStorage.getItem("sc-demo-runs") || 0) + 1;
      localStorage.setItem("sc-demo-runs", visits);
      return `You've run this demo ${visits} time(s). Refresh the page and the number is still saved!`;
    } catch (error) {
      return "localStorage is blocked in this browser.";
    }
  },

  timer(button, output) {
    let seconds = 3;
    output.textContent = `Countdown: ${seconds}`;
    button.disabled = true;
    const id = setInterval(() => {
      seconds--;
      if (seconds > 0) {
        output.textContent = `Countdown: ${seconds}`;
      } else {
        clearInterval(id);
        output.textContent = "🎉 Done! setInterval ran 3 times, then clearInterval stopped it.";
        button.disabled = false;
      }
    }, 1000);
    return null; // output is updated by the timer
  },

  random() {
    const roll = Math.floor(Math.random() * 6) + 1;
    return `🎲 You rolled a ${roll}\nMath.round(4.6) → ${Math.round(4.6)}\nMath.max(3, 9, 2) → ${Math.max(3, 9, 2)}`;
  },

  trycatch() {
    try {
      JSON.parse("not json");
      return "No error";
    } catch (error) {
      return `Oops: ${error.message}\n(The page kept working because the error was caught.)`;
    }
  },
};

// When a "Run example" button is clicked, run the matching demo
// and show its result in the box under it
const runButtons = document.querySelectorAll(".run-btn");

for (const button of runButtons) {
  button.addEventListener("click", function () {
    const name = button.dataset.demo;                     // for example "arrays"
    const output = document.getElementById("out-" + name);
    const result = demos[name](button, output);
    if (result !== null) {
      output.textContent = result;
    }
  });
}
