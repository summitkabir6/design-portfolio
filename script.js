// Orby: real Rive animation (state machine "Orby", number input "mood").
// Runtime is loaded from a CDN, so the page needs no build step.
import * as RiveNS from "https://cdn.jsdelivr.net/npm/@rive-app/canvas@2/+esm";

// The CDN build may expose Rive as a named or a default export.
const Rive = RiveNS.Rive || (RiveNS.default && RiveNS.default.Rive);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.getElementById("orby");
let moodInput = null;

if (!Rive) {
  console.error("Rive runtime not found in module export");
  showFallbackNow();
}

const rive = Rive ? new Rive({
  src: "assets/rive/orby.riv",
  canvas,
  autoplay: true,
  stateMachines: "Orby",
  onLoadError: (err) => {
    console.error("Orby failed to load:", err);
    showFallback();
  },
  onLoad: () => {
    rive.resizeDrawingSurfaceToCanvas();
    const inputs = rive.stateMachineInputs("Orby") || [];
    moodInput = inputs.find((i) => i.name === "mood") || null;
  },
}) : null;

function showFallbackNow() {
  showFallback();
}

function showFallback() {
  canvas.hidden = true;
  const img = document.getElementById("orby-fallback");
  if (img) img.hidden = false;
}

// Mood chips drive the same input the app uses.
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-on"));
    chip.classList.add("is-on");
    if (moodInput) moodInput.value = Number(chip.dataset.mood);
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

// Keep the reduced-motion flag available for future motion work.
document.documentElement.dataset.reducedMotion = reduceMotion ? "true" : "false";
