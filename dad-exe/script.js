const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({top: 0, behavior: "smooth"});
}
document.getElementById("start-button").addEventListener("click", () => showScreen("dashboard-screen"));
document.getElementById("to-game").addEventListener("click", () => showScreen("game-screen"));

const moduleContent = {
  profile: {
    eyebrow: "DAD_PROFILE / USER DETAILS",
    title: "The human behind the keyboard.",
    body: `<p><strong>Known characteristics:</strong> observant, thoughtful, fond of food, history, films and sweets.</p><p><strong>Special ability:</strong> notices tiny details while acting like he noticed absolutely nothing.</p><p><strong>Smile:</strong> lovely. This is an official system observation.</p><span class="modal-tag">OBSERVATION_LEVEL: MAX</span><span class="modal-tag">DAD_STATUS: EXCELLENT</span>`
  },
  food: {
    eyebrow: "FOOD.exe / FUEL MANAGEMENT",
    title: "A very important department.",
    body: `<p>System rule: good food improves system morale.</p><p>Favourite dessert data is incomplete, but butterscotch has been detected in the records.</p><p><strong>Critical alert:</strong> Dad should be supplied with good food and sweets at regular intervals. This is not a drill.</p><span class="modal-tag">HUNGER: ALWAYS RELEVANT</span><span class="modal-tag">SWEETS: APPROVED</span>`
  },
  history: {
    eyebrow: "HISTORY.log / ARCHIVES",
    title: "The past is not past.",
    body: `<p>Dad enjoys history, which means he knows plenty of things that happened long before this website's entire existence.</p><p>Unfortunately, this system's historical database is not qualified to challenge him. Please do not ask it to.</p><span class="modal-tag">ARCHIVES: EXTENSIVE</span><span class="modal-tag">FACT CHECK: REQUIRED</span>`
  },
  cinema: {
    eyebrow: "CINEMA.dll / ENTERTAINMENT",
    title: "Now showing: Dad's birthday.",
    body: `<p>Today's feature presentation is a limited release titled <strong>“Another Year of Being Dad.”</strong></p><p>Genre: comedy, family, occasional debugging.</p><p>Runtime: ongoing. Reviews: hopefully excellent.</p><span class="modal-tag">POPCORN: RECOMMENDED</span><span class="modal-tag">SEQUEL: CONFIRMED</span>`
  },
  trek: {
    eyebrow: "TREKKING.exe / PENDING DEPLOYMENT",
    title: "Feature request still open.",
    body: `<p><strong>Status:</strong> Not yet deployed.</p><p>Dad has expressed interest in going trekking. The system would like to formally request that this feature finally makes it into production.</p><p>Suggested next step: pick a date, plan a trip, and go make some memories.</p><span class="modal-tag">PRIORITY: HIGH</span><span class="modal-tag">BLOCKER: SCHEDULING?</span>`
  },
  memories: {
    eyebrow: "MEMORY_STORAGE / LOCAL FILES",
    title: "A few files worth keeping.",
    body: `<p>These are some of the favourite people and moments in the system. The photo slots below are ready for your pictures.</p><div class="memory-grid" id="memory-grid"></div><p class="memory-tip">To add your photos, place image files in the assets folder and follow the instructions in README.txt.</p>`
  }
};
const backdrop = document.getElementById("modal-backdrop");
function openModule(key) {
  const data = moduleContent[key];
  document.getElementById("modal-eyebrow").textContent = data.eyebrow;
  document.getElementById("modal-title").textContent = data.title;
  const body = document.getElementById("modal-body");
  body.innerHTML = data.body;
  if (key === "memories") {
    const grid = document.getElementById("memory-grid");
    const photos = [
      ["assets/dad-1.jpg", "A classic Dad moment"],
      ["assets/dad-2.jpg", "Another favourite"],
      ["assets/family-1.jpg", "The family archive"],
      ["assets/family-2.jpg", "More good memories"]
    ];
    grid.innerHTML = photos.map(([src, label]) =>
      `<div class="memory-slot"><img src="${src}" alt="${label}" onerror="this.remove();this.parentElement.insertAdjacentHTML('beforeend','<span>＋ Add photo</span>')"><span>${label}</span></div>`
    ).join("");
  }
  backdrop.classList.remove("hidden");
}
document.querySelectorAll(".module-card").forEach(card => card.addEventListener("click", () => openModule(card.dataset.modal)));
document.getElementById("modal-close").addEventListener("click", () => backdrop.classList.add("hidden"));
backdrop.addEventListener("click", e => { if (e.target === backdrop) backdrop.classList.add("hidden"); });
document.addEventListener("keydown", e => { if (e.key === "Escape") backdrop.classList.add("hidden"); });

const questions = [
  {q:"What is Dad's favourite ice cream?", options:["Chocolate","Butterscotch","Broccoli (a bold choice)"], answer:1, good:"Correct. Butterscotch dependency confirmed. 🍦", bad:"Incorrect. Please consult the dessert department and try again."},
  {q:"Which activity is still waiting to be deployed?", options:["A trip to the moon","A trekking trip","Opening a restaurant on Mars"], answer:1, good:"Correct. TREKKING.exe is still pending. Someone make it happen.", bad:"Nope. The trekking request remains open."},
  {q:"What is Dad unusually good at?", options:["Noticing tiny details","Pretending not to notice tiny details","Both of the above"], answer:2, good:"Exactly. A suspiciously powerful combination.", bad:"Think carefully. He probably noticed you choosing that answer."}
];
let questionIndex = 0;
function renderQuestion() {
  const q = questions[questionIndex];
  document.getElementById("question-count").textContent = `QUESTION 0${questionIndex+1} / 03`;
  document.getElementById("quiz-progress").style.width = `${((questionIndex+1)/3)*100}%`;
  document.getElementById("question-title").textContent = q.q;
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("next-question").classList.add("hidden");
  const options = document.getElementById("answer-options");
  options.innerHTML = "";
  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = option;
    button.addEventListener("click", () => {
      if (options.dataset.answered) return;
      options.dataset.answered = "yes";
      const correct = index === q.answer;
      button.classList.add(correct ? "correct" : "wrong");
      document.getElementById("quiz-feedback").textContent = correct ? q.good : q.bad;
      if (!correct) {
        options.querySelectorAll("button")[q.answer].classList.add("correct");
        const retry = document.createElement("button");
        retry.className = "text-button";
        retry.textContent = "Try again ↻";
        retry.addEventListener("click", () => { delete options.dataset.answered; renderQuestion(); });
        document.getElementById("quiz-feedback").appendChild(document.createElement("br"));
        document.getElementById("quiz-feedback").appendChild(retry);
      } else {
        document.getElementById("next-question").textContent = questionIndex === 2 ? "Unlock birthday payload →" : "Next question →";
        document.getElementById("next-question").classList.remove("hidden");
      }
    });
    options.appendChild(button);
  });
}
document.getElementById("next-question").addEventListener("click", () => {
  questionIndex++;
  if (questionIndex >= questions.length) showScreen("final-screen");
  else renderQuestion();
});
renderQuestion();

document.getElementById("reveal-letter").addEventListener("click", e => {
  document.getElementById("letter").classList.remove("hidden");
  e.currentTarget.textContent = "Birthday message opened ♥";
  e.currentTarget.disabled = true;
  e.currentTarget.style.opacity = ".75";
});
document.getElementById("secret-trigger").addEventListener("click", e => {
  const secret = document.getElementById("secret-message");
  secret.classList.toggle("hidden");
  e.currentTarget.textContent = secret.classList.contains("hidden") ? "psst... there's one more thing ↗" : "okay, secret revealed ♥";
});

document.addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "d" && e.altKey && e.shiftKey) {
    alert("SECRET DEVELOPER CONSOLE\\n\\nYou found the backdoor.\\nPlease do not tell the security team.\\n\\n— the developer");
  }
});
