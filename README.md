# Summit Kabir · UI/UX portfolio

Design portfolio built around LockedIn, an accountability app where Orby, an AI guide, helps you train and cut phone time.

Everything on the page is the real app: screens exported from Figma and the original motion prototypes.

## Structure
- `index.html`: the whole site, one static page (no build step).
- `img/`: app screens exported from Figma (WebP), Orby faces, and the rep-counter screen recording.
- `protos/`: the original LockedIn motion prototypes (Ignite, goals complete, streak flame, Orby popups, Out of minutes, effort slider, Friends, live challenge, Live Activities, widgets). `protos/embed.js` shows only the phone when a prototype is embedded in the page.
- `rive.js`, `rive.wasm`: the Rive web runtime (@rive-app/canvas 2.51.0).
- `orby-riv.js`: the production Orby Rive file, embedded as data. State machine `Orby`, view-model inputs `mood` (0 Idle to 15 Sad), `stage`, `lit`, `levelUp`.

## Notes
- Live at https://summit-design-portfolio.vercel.app (hosted on Vercel from this repo).
- Motion plays even when the device has Reduce Motion on, by design.
- Body map art: react-muscle-highlighter (MIT).
