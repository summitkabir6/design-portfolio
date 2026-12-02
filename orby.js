// Shared Orby loader. Uses the Rive View Model (data binding) property "mood",
// not the deprecated state-machine inputs API.
// The runtime comes from a CDN, so the site needs no build step.
import * as RiveNS from "https://cdn.jsdelivr.net/npm/@rive-app/canvas@2/+esm";

const Rive = RiveNS.Rive || (RiveNS.default && RiveNS.default.Rive);

/**
 * Mounts Orby on a canvas.
 * Returns { setMood(n), ready } where setMood is a no-op until the file loads.
 * If the runtime or file fails, the fallback <img> with id "orby-fallback" is shown.
 */
export function loadOrby(canvas, { fallbackId = "orby-fallback" } = {}) {
  const state = { moodProp: null, pending: null };

  function showFallback() {
    canvas.hidden = true;
    const img = document.getElementById(fallbackId);
    if (img) img.hidden = false;
  }

  if (!Rive) {
    console.error("Rive runtime not found in module export");
    showFallback();
    return { setMood() {} };
  }

  const rive = new Rive({
    src: "assets/rive/orby.riv",
    canvas,
    autoplay: true,
    stateMachine: "Orby",
    autoBind: true,
    onLoadError: (err) => {
      console.error("Orby failed to load:", err);
      showFallback();
    },
    onLoad: () => {
      rive.resizeDrawingSurfaceToCanvas();
      const vmi = rive.viewModelInstance;
      state.moodProp = vmi ? vmi.number("mood") : null;
      if (state.pending !== null && state.moodProp) {
        state.moodProp.value = state.pending;
      }
    },
  });

  return {
    setMood(n) {
      state.pending = n;
      if (state.moodProp) state.moodProp.value = n;
    },
  };
}
