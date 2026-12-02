import { loadOrby } from "./orby.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Hero Orby: mood chips set the Rive "mood" view-model property.
const orby = loadOrby(document.getElementById("orby"));

const chips = document.querySelectorAll(".chip");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("is-on"));
    chip.classList.add("is-on");
    orby.setMood(Number(chip.dataset.mood));
  });
});

// Project filters.
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((f) => f.classList.remove("is-on"));
    btn.classList.add("is-on");
    const want = btn.dataset.filter;
    projects.forEach((p) => {
      const show = want === "all" || p.dataset.cat === want;
      p.classList.toggle("is-hidden", !show);
    });
  });
});

document.documentElement.dataset.reducedMotion = reduceMotion ? "true" : "false";
