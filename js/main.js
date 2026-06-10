/* ── Site configuration: swap these two values to go live ─────────────── */
const CONFIG = {
  // Where trial-lesson requests are sent. PLACEHOLDER: replace with Gabriel's real address.
  bookingEmail: "gabriel.padilla.lessons@example.com",
  // Optional: paste a Calendly/Cal.com link and every booking CTA opens it instead of the form.
  calendlyUrl: "",
};
/* ─────────────────────────────────────────────────────────────────────── */

let test = null;
let pendingResult = null;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ── Test widget ── */

function startTest(language) {
  test = new PlacementTest(language);
  $("#test-start").hidden = true;
  $("#test-result").hidden = true;
  $("#test-question").hidden = false;
  renderQuestion();
}

function renderQuestion() {
  const { level, q, options } = test.nextQuestion();
  renderLadder(level);
  $("#question-counter").textContent = "Question " + (test.totalAsked + 1);
  $("#question-text").textContent = q;

  const box = $("#question-options");
  box.innerHTML = "";
  options.forEach(({ text, correct }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.textContent = text;
    btn._correct = correct;
    btn.addEventListener("click", () => answer(btn, correct));
    box.appendChild(btn);
  });

  const card = $("#test-question");
  card.classList.remove("slide-in");
  void card.offsetWidth; // restart animation
  card.classList.add("slide-in");
}

function answer(btn, correct) {
  $$("#question-options .option").forEach((b) => (b.disabled = true));
  btn.classList.add(correct ? "correct" : "incorrect");
  if (!correct) {
    $$("#question-options .option").forEach((b) => {
      if (b._correct) b.classList.add("reveal");
    });
  }
  const state = test.recordAnswer(correct);
  setTimeout(() => {
    if (state === "finished") renderResult();
    else renderQuestion();
  }, 700);
}

function renderLadder(activeLevel) {
  const ladder = $("#level-ladder");
  ladder.innerHTML = "";
  LEVELS.forEach((lvl) => {
    const chip = document.createElement("span");
    chip.className = "ladder-chip";
    chip.textContent = lvl;
    if (test.cleared.includes(lvl)) chip.classList.add("cleared");
    if (lvl === activeLevel) chip.classList.add("active");
    ladder.appendChild(chip);
  });
}

function renderResult() {
  const placement = test.placement();
  const info = LEVEL_RESULTS[placement];
  pendingResult = { level: placement === "PRE_A1" ? "A1 (starter)" : placement, language: test.language };

  $("#test-question").hidden = true;
  $("#test-result").hidden = false;
  $("#result-badge").textContent = info.badge;
  $("#result-title").textContent = info.title;
  $("#result-desc").textContent = info.desc;
  $("#result-next").textContent = info.next;
  $("#result-meta").textContent =
    (test.language === "english" ? "English" : "Spanish") +
    " · " + test.totalAsked + " questions · CEFR-aligned";

  const cta = $("#result-cta");
  cta.textContent = "Book a trial lesson at your level";
  cta.onclick = () => {
    prefillBooking();
    location.hash = "#book";
  };
}

function prefillBooking() {
  if (!pendingResult) return;
  $("#form-language").value = pendingResult.language;
  const levelSelect = $("#form-level");
  const code = pendingResult.level.split(" ")[0];
  if ([...levelSelect.options].some((o) => o.value === code)) levelSelect.value = code;
}

/* ── Booking form (no backend: composes an email) ── */

function submitBooking(e) {
  e.preventDefault();
  const name = $("#form-name").value.trim();
  const email = $("#form-email").value.trim();
  const language = $("#form-language").value;
  const level = $("#form-level").value;
  const goal = $("#form-goal").value.trim();

  const subject = "Trial lesson request — " + name + " (" + language + ", " + level + ")";
  const body = [
    "Name: " + name,
    "Email: " + email,
    "Language: " + language,
    "Level: " + level,
    "Goal: " + (goal || "(not specified)"),
  ].join("\n");

  window.location.href =
    "mailto:" + CONFIG.bookingEmail +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  $("#form-status").textContent =
    "Your email app should open with the request ready to send. If it doesn't, write to " + CONFIG.bookingEmail + ".";
  $("#form-status").hidden = false;
}

/* ── Wiring ── */

document.addEventListener("DOMContentLoaded", () => {
  $$("[data-start-test]").forEach((btn) =>
    btn.addEventListener("click", () => startTest(btn.dataset.startTest))
  );
  $("#booking-form").addEventListener("submit", submitBooking);
  $("#retake").addEventListener("click", () => {
    $("#test-result").hidden = true;
    $("#test-start").hidden = false;
  });

  // If a Calendly link is configured, booking CTAs open it directly.
  if (CONFIG.calendlyUrl) {
    $$("[data-book]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        window.open(CONFIG.calendlyUrl, "_blank", "noopener");
      });
    });
  }

  // FAQ accordion
  $$(".faq-item button").forEach((btn) =>
    btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"))
  );

  $("#year").textContent = new Date().getFullYear();
});
