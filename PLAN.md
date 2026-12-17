# Wedding invitation: build plan

## Progress

```
[████████████████░░░░]  80%   8 of 10 steps done
```

**Next:** try the live site on a real phone (finishes step 9), then step 10. Live at
https://wedding-invite-24y.pages.dev (Cloudflare Pages deploys `main`). Work is on the `build/site` branch.

| #   | Step                            | Status                   |
| --- | ------------------------------- | ------------------------ |
| 1   | Project setup, linting, tests   | ✅ Done                  |
| 2   | Hosting on Cloudflare Pages     | ✅ Done                  |
| 3   | Theme, config, section registry | ✅ Done                  |
| 4   | Shared components               | ✅ Done                  |
| 5   | Hero, Welcome, Countdown        | ✅ Done                  |
| 6   | Story, Events, Venue            | ✅ Done                  |
| 7   | Opening sequence                | ✅ Done                  |
| 8   | Auto-scroll and music           | ✅ Done                  |
| 9   | Phones, accessibility, speed    | 🟡 Real phone check left |
| 10  | Real content and launch         | ⬜                       |

## Resuming work (read this first)

1. Read this file, then [design/README.md](design/README.md).
2. Open `design/demo.html` and look at the approved design.
3. Run `npm install`, then `npm run check` to confirm the project is healthy.
4. Run `git status` to see what is uncommitted.
5. Do **one step at a time**. Stop after each step and let the owner check it.

**After finishing a step:** tick its boxes, update the table, the progress bar (2 blocks = 10%)
and "Next", and add a line to the log at the bottom.

## What we are building

A single-page Telugu wedding invitation, opened mostly on phones from a WhatsApp link,
hosted on Cloudflare Pages. It is static: **no backend, no database, no RSVP**.

### Owner's decisions

- Telugu traditional style: English text with Telugu headings.
- Opening screen laid out like the [Zareqia demo](https://zareqia.com/invite/demo?template=royal-grace);
  colours from [Saketh & Amrutha](https://sakethwedsamrutha.sitesfare.app/).
- Modular and reusable, so sections can be added or removed later.
- Smooth transitions and blended edges between blocks.
- Akshintalu bursts and bride/groom pop-ups on the first page only.
- All artwork is our own. Do not copy images or music from the reference sites,
  including that couple's photos. Story photos stay as placeholders until the owner supplies theirs.

## Tools

| Need      | Choice                                                     |
| --------- | ---------------------------------------------------------- |
| App       | React 19 + Vite 8 + TypeScript 6 (strict)                  |
| Styling   | Tailwind CSS 4 + CSS variables                             |
| Animation | CSS transitions and the Web Animations API (no library)    |
| Fonts     | Fontsource (install in step 3)                             |
| Quality   | ESLint 9, Prettier                                         |
| Tests     | Vitest + Testing Library, Playwright (uses installed Edge) |
| Hosting   | GitHub + Cloudflare Pages                                  |

TypeScript 7 and ESLint 10 are deliberately not used: the lint plugins did not support them
in December 2026. npm warns that ESLint 9 is deprecated; upgrade when `eslint-plugin-jsx-a11y` allows.

No router, no state library.

## Folder structure (target)

```
src/
  app/            App, section renderer
  config/         wedding.ts (all content), types.ts
  theme/          colours, fonts, spacing
  opening/        Doors, Medallion, Curtains, Garden, Akshintalu, Couple
  sections/
    registry.ts   section type -> component
    Hero/  Welcome/  Countdown/  Story/  Events/  Venue/
  components/     Button, SectionHeading, ArchFrame, Thoranam, Reveal
  hooks/          useCountdown, useAutoScroll, useMusic
  lib/            calendar file, map links, dates
public/           photos, music, link preview image
tests/            setup.ts, e2e/
design/           approved design (reference only)
```

Create a folder when its first file is needed.

## Engineering rules

- One list in `config/wedding.ts` decides which sections show and in what order.
- Sections never import each other. Shared visuals go in `components/`.
- Names, dates and addresses live only in the config, typed by `config/types.ts`.
- Logic goes in hooks and `lib/`; components stay mostly markup.
- Colours and fonts come from theme variables, never typed into a component.
- Unit tests for logic (countdown, calendar file, registry), a phone browser test for the flow.
- Accessible: real buttons, alt text, readable contrast, respect `prefers-reduced-motion`.
- `npm run check` must pass before a step counts as done.
- One commit per step. Commit and push only when the owner asks.

Config shape:

```ts
sections: [
  { type: 'hero' },
  { type: 'welcome', message: '...' },
  { type: 'countdown' },
  { type: 'story', items: [/* title, text, photo */] },
  { type: 'events' },
  { type: 'venue' },
]
```

## Steps in detail

### 1. Project setup ✅

- [x] React, Vite, TypeScript, Tailwind
- [x] ESLint, Prettier, Vitest, Playwright
- [x] Blank page runs; `npm run check` and `npm run test:e2e` pass
- [x] Committed

### 2. Hosting ✅

- [x] Empty GitHub repository (ask the owner; private is fine)
- [x] Push the code
- [x] Owner signs in to Cloudflare and connects the repo: build `npm run build`, output `dist`
- **Done when:** the page is live at a `pages.dev` link

### 3. Theme, config, section registry ✅

- [x] `theme/` variables from the colour table in `design/README.md`
- [x] Fonts through Fontsource
- [x] `config/types.ts` and `config/wedding.ts` with placeholder content
- [x] `sections/registry.ts` and the section renderer
- **Done when:** deleting a line from the config removes that section

### 4. Shared components ✅

- [x] `SectionHeading`, `Button`, `ArchFrame`, `ArchCard`, `Diamond`, `Divider`, `Thoranam`, `Reveal`
- **Done when:** they look like the demo

### 5. Hero, Welcome, Countdown ✅

- [x] Hero with garden artwork and text (static first)
- [x] Welcome block
- [x] Countdown with `useCountdown` and its tests
- **Done when:** they match the demo, with blended edges

### 6. Story, Events, Venue ✅

- [x] Story with photo frames (done in step 4)
- [x] Event cards with working calendar file and directions link
- [x] Venue with address and map
- **Done when:** buttons work on a phone (checked in a phone-sized browser; still to try on a real phone)

### 7. Opening sequence ✅

- [x] Doors and medallion
- [x] Curtains, garden depth, text rising in
- [x] Akshintalu and couple, first screen only
- **Done when:** the timeline in `design/README.md` matches

### 8. Auto-scroll and music ✅

- [x] `useAutoScroll`, cancelled by any guest interaction
- [x] Sound button on the doors (left out in step 7), `useMusic`: starts on the tap, can be muted
- **Done when:** both behave on a phone

### 9. Phones, accessibility, speed

- [x] Small phones (320 px) to desktop
- [x] Reduced-motion version
- [x] Image and audio sizes
- **Done when:** checks pass and it feels smooth on a real phone

### 10. Real content and launch

- [ ] Names, parents' names, dates, times, venue addresses
- [ ] Three story photos and a music file the owner may use
- [ ] WhatsApp link preview tags written directly in `index.html`
- [ ] Domain (optional)
- **Done when:** the owner approves the live link

## Future improvements

- **Sideways slides:** "Our story" and "The celebrations" show one item at a time and move left to the next.
  Moving from the story block to the celebrations block stays a vertical scroll. To settle when building: how
  the automatic scroll steps through the slides, and controls for guests who cannot swipe.

## Log

- **2026-12-16:** design approved. Step 1 done (uncommitted). Hosting postponed.
  Design saved in `design/`, plan written.
- **2026-12-16:** step 3 done. Sections are plain stand-ins until steps 4 to 6.
- **2026-12-16:** step 4 done. `Reveal` uses CSS and `useInView`; Motion is still to be installed for step 7.
  The event buttons are shown but do nothing until step 6.
- **2026-12-16:** step 5 done. Curtains and garden are in `src/opening/`, already tied back and in three layers
  so step 7 only has to animate them. Artwork shades are in `src/theme/art.ts`.
- **2026-12-16:** step 6 done. Calendar files and map links are built in `src/lib/`. Set `mapQuery` in the config
  when the hall name alone does not find the right spot. Try "Add to calendar" on a real Android phone and
  iPhone, including from inside WhatsApp; if it fails there, switch to Google Calendar links.
- **2026-12-16:** step 7 done. Motion is not needed. `opening: false` in the config removes the doors.
  `OpeningContext` tells sections when to animate; reduced-motion guests get no animation.
- **2026-12-16:** step 8 done. The music file is still needed: put it in `public/` and set `music` in the
  config; test real playback on a phone then. Scroll times are in `src/opening/timing.ts`.
- **2026-12-16:** step 9 checked on 320 to 1280 px; accessibility test added (`tests/e2e/accessibility.spec.ts`).
  First visit is about 285 KB. `public/_headers` sets caching. Still to do: try it on a real phone. There are no
  photos or music yet: resize them before adding them.
- **2026-12-16:** royal palette (maroon, crimson, gold, emerald) replaces the softer colours at the owner's request.
- **2026-12-16:** added the save-the-date section (`src/sections/SaveTheDate/`) before the venue. Its tagline and
  hashtag are in the config.
- **2026-12-16:** step 2 done. The owner connected the GitHub repository in Cloudflare; live site checked.
- **2026-12-16:** auto-scroll now continues from the countdown through the story and events, ending on save the date
  (about a minute after the tap), at the owner's request. Times and speed are in `src/opening/timing.ts`.
