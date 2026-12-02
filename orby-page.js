import { loadOrby } from "./orby.js";

// Each behavioural state maps to an Orby face (Rive "mood" value).
// Lapsed users get a question face, not a sad one: no guilt.
const STATES = {
  NEW: {
    mood: 2,
    rule: "Days 1 to 3.",
    budget: "1 push, evening only.",
    does: "Asks one question about the user's own reason. No goal pressure.",
    copy: "Want to try your first reps tonight?",
  },
  ACTIVE: {
    mood: 14,
    rule: "Goal hit on 5 or more of the last 7 days, and the app opened in the last 48 hours.",
    budget: "At least 2 pushes a day. A second push must be a different type.",
    does: "Insight from the user's own data once it exists. Until then, a plain suggestion.",
    copy: "You've hit your goal before noon 5 of the last 7 days. Want your reminder at 11:30?",
  },
  SLIPPING: {
    mood: 7,
    rule: "Goal hit on 1 to 4 of the last 7 days, and the app opened in the last 72 hours.",
    budget: "1 push a day, only if goals aren't done.",
    does: "Evening save around 20:30, naming the user's own reason where they gave one.",
    copy: "Still time to get your reps in? Your why is one tap away.",
  },
  LAPSED: {
    mood: 5,
    rule: "No goal hit in the last 3 days, or 2 pushes ignored in a row.",
    budget: "1 check-in every 3 days, nothing else.",
    does: "A check-in with 3 or 4 tap answers. Asks nothing physical. No guilt.",
    copy: "What's been in the way this week?",
  },
  DORMANT: {
    mood: 8,
    rule: "No app open in 7 or more days.",
    budget: "1 check-in a week, then silence until the next open.",
    does: "One weekly check-in, then nothing until the user opens the app.",
    copy: "Want to pick up where you left off, or take a break?",
  },
};

const orby = loadOrby(document.getElementById("orby"));

const buttons = document.querySelectorAll(".state");
const ruleEl = document.getElementById("ex-rule");
const budgetEl = document.getElementById("ex-budget");
const doesEl = document.getElementById("ex-does");
const copyEl = document.getElementById("ex-copy");

function show(key) {
  const s = STATES[key];
  if (!s) return;
  ruleEl.textContent = s.rule;
  budgetEl.textContent = s.budget;
  doesEl.textContent = s.does;
  copyEl.textContent = s.copy;
  orby.setMood(s.mood);
  buttons.forEach((b) => b.classList.toggle("is-on", b.dataset.state === key));
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => show(btn.dataset.state));
});

show("NEW");
