<h1 align="center"><a href="https://summit-design-portfolio.vercel.app">summit-design-portfolio.vercel.app</a></h1>

<p align="center"><b>Summit Kabir · UI/UX portfolio, built around LockedIn</b></p>

<p align="center"><img src="docs/hero.gif" width="760" alt="Orby follows the cursor in the hero, then gets dizzy when circled"></p>
<p align="center"><sub>Orby follows the cursor in the hero. Circle him enough and he gets dizzy.</sub></p>

---

## What this is

A one-page portfolio of my design work on **LockedIn**, an accountability app. Its AI guide, Orby, helps you train and cut phone time.

The page is a guided tour. Orby, the app's own character, flies through the page with you. He explains each case study, slides the phone screens across, and reacts to what you do.

Everything on the page is the real app:
- every phone screen is a frame exported from the LockedIn Figma file
- every moving phone is one of the original motion prototypes I built for the app
- Orby runs from the app's production Rive file

## A quick look

<table>
<tr>
<td width="50%"><img src="docs/s-hero.jpg" alt="Hero"><br><sub><b>Hero.</b> Orby, live from the app's Rive file, beside a real Home screen.</sub></td>
<td width="50%"><img src="docs/s-process.jpg" alt="Process"><br><sub><b>Process.</b> The same onboarding, before (14 slides) and after (one chat).</sub></td>
</tr>
<tr>
<td><img src="docs/s-camera.jpg" alt="Rep camera"><br><sub><b>Rep camera.</b> A screen recording of the live rep counter, and the "Out of minutes" lock screen.</sub></td>
<td><img src="docs/s-thinks.jpg" alt="How Orby thinks"><br><sub><b>How Orby thinks.</b> The rules behind every message, with Live Activities and widgets running.</sub></td>
</tr>
</table>

## What's on the page

| Section | What it shows |
|---|---|
| Hero | Orby follows your cursor. Circle him enough and he gets dizzy. |
| Onboarding | Setup redesigned from 14 separate slides into one tap-only chat with Orby. |
| Orby | The guide character: 16 moods, evolution stages, and a live "Try Orby" spot that Orby flies into. |
| Home and streak | Daily goals, the Ignite swipe, the all-goals-done takeover, streak flame states. |
| Rep camera | Real reps earn real minutes. Includes a screen recording of the live rep counter. |
| Journal | One-tap logging: body map, 1–10 effort slider with Orby as the thumb, nutrition, barcode. |
| Friends | VS races and co-op challenges. |
| Process | The same onboarding, before and after. |
| How Orby thinks | The rules behind every message Orby sends, and the research they come from. |
| Business | The problem in numbers, and the company the app comes from. |

## Why it's built this way

**Real material only.** A portfolio full of redrawn mock-ups shows that I can redraw mock-ups. The screens here are the exact Figma frames, and the prototypes are the files I handed to the developer. They're embedded and running, not recorded.

<p align="center"><img src="docs/tour.gif" width="760" alt="Orby flies into the Onboarding section, narrates it and slides the screens with his hand"></p>
<p align="center"><sub>Entering a section: Orby flies in, says the intro, then slides the screens across with his hand.</sub></p>

**Orby carries the words.** Recruiters skim. The section titles stay on the page so a skim still makes sense. The detail lives in Orby's speech bubble: each section's intro, its Problem / Decision / Trade-off, and the hints for each prototype. He says each line once, at the moment you're looking at that part. The guide that runs the app's onboarding also runs the portfolio, which shows the product idea instead of describing it.

**Movement means something.** Every reward on the page is tied to something the visitor did: arriving in a section, finishing a reel, circling Orby. Nothing is random. That's on purpose. LockedIn's own rules forbid random rewards and cliffhangers, and a portfolio for that app shouldn't use them either.

**Orby never jumps.** Every change of position is animated. Short moves are gentle hops, long ones are arcs with a flip, and when his target moves he eases toward it.

**The reels only move when someone moves them.** Orby slides each reel himself, with a visible hand. It rests as an open palm on the phone he's about to pull, then closes into a fist while he drags it. Visitors can drag with a mouse or swipe on touch. Nothing slides on a timer by itself.

<p align="center"><img src="docs/drag.gif" width="680" alt="A visitor drags the Journal reel with the mouse"></p>
<p align="center"><sub>Visitors can grab and drag any reel. Orby steps back while they do.</sub></p>

**Process, not just pixels.** Each case study states its Problem, Decision and Trade-off, and the Process section shows before and after. Showing the reasoning, including what was given up, is what separates design from decoration.

**Fewer words.** Headlines are short and most paragraphs are gone. Orby says what's left, a line at a time.

## How it works

### Orby, the tour guide
- **Spots.** About 30 empty spaces in the layout, placed next to headings, prototypes, reels, the video, the before/after and the stats. Orby always goes to the spot closest to where you're reading. The spots reserve real space, so he doesn't sit on top of content when he's resting.
- **Flight.** He moves between spots on an eased arc. Long trips get a flip, takeoff and landing squash him, and landings throw a few sparks.
- **Narration.** The first time you enter a section, he queues that section's lines. Each line stays up for a time based on its length.
- **Reel tours.** 1.5 seconds after you reach a section, he starts on its reel. He slides one screen at a time with the hand, names each screen when he isn't mid-sentence, and stops at the last one. Touching, dragging or swiping a reel pauses him for 5 seconds.
- **The Try Orby spot.** On the Orby section, the "Try Orby" card starts with an empty spot. Orby flies in and fills it, and the mood, evolution and level-up buttons then control him.
<p align="center"><img src="docs/tryorby.gif" width="760" alt="Orby lands in the Try Orby spot and changes mood and evolution stage"></p>
<p align="center"><sub>The "Try Orby" spot: Orby flies in, then the buttons change his mood and evolution stage.</sub></p>

- **Hero.** He follows the cursor on a spring and changes face as it gets closer. Circling him about 1.6 times makes him dizzy: stars orbit his head, his eyes spin, he wobbles, then recovers.
- **Rive.** Orby is driven through the Rive file's view-model inputs: `mood` (0–15), `stage` (0–3), `lit` and `levelUp`. The dizzy stars and spiral eyes are a separate layer drawn on top of him, because the file has no dizzy expression.

### The live prototypes

<p align="center"><img src="docs/protos.gif" width="760" alt="Live prototypes on the Home section: the Ignite swipe and the Home lit state"></p>
<p align="center"><sub>The original prototypes running in the page: swiping up to ignite the streak, then finishing the last goal.</sub></p>
- Each prototype in `protos/` is the original file, unchanged except for one added line that loads `protos/embed.js`.
- `embed.js` hides everything except the phone, scales it to fit its frame, and paints the background to match the section behind it.
- It also takes commands from the page, so the buttons under each phone (Day 1 step, Finish last goal, Revive day…) press the prototype's own controls.
- Prototypes only load when they're about to scroll into view, so the page stays light.

### Motion
- Motion plays even when the device has Reduce Motion turned on. That's a deliberate choice: the motion is the work being shown.
- Animations use `transform` and `opacity` only, and scrolling is eased in code so it behaves the same on every device.

### On phones

<p align="center"><img src="docs/mobile.gif" width="300" alt="The portfolio on a phone-sized screen"></p>
<p align="center"><sub>Same tour on a phone-sized screen. The layout stacks into one column and Orby shrinks.</sub></p>

### Layout checks
Before each publish, the page is rendered in a headless browser at 1440, 1280, 1024, 768 and 390px widths. A script flags any two text blocks, phones or controls that overlap, and any sideways scrolling. Orby and his speech bubble are left out of that check because they float on purpose. Every published version has passed.

## Structure

```
index.html          the whole site: one static page, no build step
docs/               README media: screen recordings (GIF) and screenshots of the live site
img/                app screens exported from Figma (WebP), Orby faces, the rep-counter recording (MP4)
protos/             the original LockedIn motion prototypes, plus embed.js
  motion.html         Ignite, Home lit state, Orby popups, Live Activities, action widgets
  goals.html          all goals complete
  flame.html          streak flame states
  effort.html         effort slider (with the app's real body map)
  locked.html         out of minutes / app lock
  friends.html        group chat and nudges
  live.html           live challenge on Home
  embed.js            shows only the phone and fits it to its frame
orby-riv.js         the production Orby Rive file, embedded as data
rive.js, rive.wasm  Rive web runtime (@rive-app/canvas 2.51.0)
```

## Run it locally

It's a static site, but serve it over HTTP rather than opening the file directly, because the prototypes load in iframes:

```
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

Vercel deploys every push to `main` to https://summit-design-portfolio.vercel.app.

## Credits

- Product design, prototypes and this site: Summit Kabir.
- Rive web runtime: [@rive-app/canvas](https://github.com/rive-app/rive-wasm) (MIT).
- Body map art: [react-muscle-highlighter](https://github.com/soroojshehryar/react-muscle-highlighter) (MIT).
- Fonts: Instrument Serif, Poppins, Geist and Inter, via Google Fonts.
- Statistics: Pew Research Center, survey of 9,750 U.S. adults.
