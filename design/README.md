# Final approved design

The owner approved this design. The real site must match it.

## How to check against it

- **Open it:** double-click `demo.html` (needs internet for the fonts). Tap the medallion.
- **Whole page at once:** add `#full` to the address (`demo.html#full`).
- **Exact values:** `source/Main.dc.html` holds every style, SVG drawing, timing and keyframe.
  When this file and the code disagree, the code in `source/` wins.
- **Online copy:** https://claude.ai/artifact/NAYzfrAKcZ8B1dNZBdC4TW (private to the owner).

`demo.html` and `source/` are references only. Do not import them into `src/`, lint them or ship them.
`source/*.dc.html` needs the design canvas runtime, so it does not open on its own.

## Screen

Designed at **390 x 844** (phone). On larger screens, keep the column centred.

## Colours

A royal palette, asked for by the owner on 2026-12-16 in place of the demo's softer one. These values
(and `src/theme/`) win over the colours in `demo.html` and `source/`; layout and timing still come from
those.

| Use | Value |
|---|---|
| Ink (body text) | `#240D08` |
| Soft ink | `#4A2A1C` |
| Crimson (names, headings, countdown) | `#9B0A2C` |
| Maroon (doors, curtains) | `#850C2A`, `#4C0515` |
| Turmeric | `#F4A800` |
| Light gold | `#FFD45C` |
| Dark gold | `#7C4F00` |
| Gold line | `#D19A0C` |
| Emerald (leaves, events) | `#0B5A34`, `#14804A` |
| Ivory (page) | `#FDF0D0`, `#FFF7E3` |
| Warm sand | `#F8D88F` |

The events block is emerald, blended into the ivory above and below.

## Fonts

- **Cormorant Garamond** (500, 600, 700, italic 500): all English text.
- **Noto Serif Telugu** (500, 700): Telugu text.

## Save the date

Added by the owner on 2026-12-16, shown just before the venue. It is not in `demo.html`. The motion follows
https://invitemaker.in/template/im183-save-the-date with our own artwork: a garlanded car drives down a
leaf-lined road, wipes away the "Save the Date" written along it and uncovers the date, names and hashtag.

After the countdown the page keeps scrolling by itself, slowly, and stops at save the date (added 2026-12-16).

## Page order

1. **Opening doors:** two embossed mango-leaf panels, gold cord down the middle, scalloped
   medallion with pearls ("TAP TO OPEN" / తెరవడానికి తాకండి), sound button top right.
2. **Hero:** curtains with pearl edges over a garden (gopuram, banana plants, kalash pots,
   lotus pond, flower bed). Blessing, names, parents' names, date. "SCROLL" pill.
3. **Welcome:** సాదర ఆహ్వానం and an invitation message, full screen.
4. **Countdown:** శుభ ముహూర్తం, days / hours / mins / secs in arched boxes, full screen, red.
5. **Story (మా కథ):** Pelli choopulu, Nischitartham, Seven steps, each with an arched photo frame.
6. **Events (పెళ్లి వేడుకలు):** Haldi, Sangeet, Muhurtham, Reception, with "Add to calendar"
   and "Directions".
7. **Venue (కళ్యాణ వేదిక):** hall, address, map, closing line మీ రాక మాకు ఆనందం.

The mango-leaf thoranam stays fixed at the top after opening.
Blocks blend into each other with gradients. There are no hard colour edges.

## Timeline after the tap

| Time | What happens |
|---|---|
| 0 s | Medallion fades and grows slightly |
| 0.3 s | Doors swing open (1.8 s) |
| 1.3 s | Curtains draw apart and tie back (2.2 s) |
| 1.6 – 2.2 s | Garden layers settle: far, middle, near (2.6 s each) |
| 2.6 s | Akshintalu burst from both sides; bride (left) and groom (right) peep in for 3.2 s |
| 2.8 s | Thoranam drops in |
| 3.4 – 5.5 s | Text lines rise in one by one (0.3 s apart) |
| 6 s | "SCROLL" hint appears |
| 9 s | Auto-scroll to Welcome (2.8 s, sine easing) |
| 16.8 s | Auto-scroll to Countdown |

- Akshintalu and the couple appear **only on this first screen**, never while scrolling.
- A scroll, wheel or touch by the guest cancels the auto-scroll.
- Welcome and Countdown text fades and rises in when reached (1.8 s).

## Placeholders in the demo

Names (Arjun & Lakshmi), parents' names, dates (countdown target `2027-02-14T09:22:00+05:30`),
venue, address, map, story photos and story text. The sound button plays nothing, and the
calendar and directions buttons do nothing yet. The real site must make these work.

Events shown: Haldi 12 Feb 9:00 AM, Sangeet 13 Feb 6:30 PM, Muhurtham 14 Feb 9:22 AM,
Reception 16 Feb 7:00 PM.
