# Wedding invitation: build plan

## Progress

```
[██░░░░░░░░░░░░░░░░░░]  10%   1 of 10 steps done
```

**Next:** step 3 (step 2, hosting, was postponed by the owner)

| #   | Step                            | Status                     |
| --- | ------------------------------- | -------------------------- |
| 1   | Project setup, linting, tests   | ✅ Done, not committed yet |
| 2   | GitHub and Cloudflare Pages     | ⏸️ Postponed               |
| 3   | Theme, config, section registry | ⬜ Next                    |
| 4   | Shared components               | ⬜                         |
| 5   | Hero, Welcome, Countdown        | ⬜                         |
| 6   | Story, Events, Venue            | ⬜                         |
| 7   | Opening sequence                | ⬜                         |
| 8   | Auto-scroll and music           | ⬜                         |
| 9   | Phones, accessibility, speed    | ⬜                         |
| 10  | Real content and launch         | ⬜                         |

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
| Animation | Motion (install in step 5 or 7)                            |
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
- [ ] Commit (waiting for the owner to ask)

### 2. Hosting ⏸️

- [ ] Empty GitHub repository (ask the owner; private is fine)
- [ ] Push the code
- [ ] Owner signs in to Cloudflare and connects the repo: build `npm run build`, output `dist`
- **Done when:** the page is live at a `pages.dev` link

### 3. Theme, config, section registry

- [ ] `theme/` variables from the colour table in `design/README.md`
- [ ] Fonts through Fontsource
- [ ] `config/types.ts` and `config/wedding.ts` with placeholder content
- [ ] `sections/registry.ts` and the section renderer
- **Done when:** deleting a line from the config removes that section

### 4. Shared components

- [ ] `SectionHeading`, `Button`, `ArchFrame`, `Thoranam`, `Reveal`
- **Done when:** they look like the demo

### 5. Hero, Welcome, Countdown

- [ ] Hero with garden artwork and text (static first)
- [ ] Welcome block
- [ ] Countdown with `useCountdown` and its tests
- **Done when:** they match the demo, with blended edges

### 6. Story, Events, Venue

- [ ] Story with photo frames
- [ ] Event cards with working calendar file and directions link
- [ ] Venue with address and map
- **Done when:** buttons work on a phone

### 7. Opening sequence

- [ ] Doors and medallion
- [ ] Curtains, garden depth, text rising in
- [ ] Akshintalu and couple, first screen only
- **Done when:** the timeline in `design/README.md` matches

### 8. Auto-scroll and music

- [ ] `useAutoScroll`, cancelled by any guest interaction
- [ ] `useMusic`: starts on the tap, can be muted
- **Done when:** both behave on a phone

### 9. Phones, accessibility, speed

- [ ] Small phones (320 px) to desktop
- [ ] Reduced-motion version
- [ ] Image and audio sizes
- **Done when:** checks pass and it feels smooth on a real phone

### 10. Real content and launch

- [ ] Names, parents' names, dates, times, venue addresses
- [ ] Three story photos and a music file the owner may use
- [ ] WhatsApp link preview tags written directly in `index.html`
- [ ] Domain (optional)
- **Done when:** the owner approves the live link

## Log

- **2026-12-16:** design approved. Step 1 done (uncommitted). Hosting postponed.
  Design saved in `design/`, plan written.
