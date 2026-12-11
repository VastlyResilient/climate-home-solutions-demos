# Variation I, "Into the thermostat" (round 4, 2026-12-10)

Served at http://127.0.0.1:4713/dial/ (from `mockups/`). Add `?probe` for a live readout; it also draws the configured film ring in green.

Built only from the parts Bobby loved, in one type family (Geist) on AeroCore's sky-to-sand band. All code was copied from `aerocore/`, `shinta/` and `mvn/`, and none of those folders was edited. New files: `dial/` and `../img/dial-*.jpg`.

## Section by section
1. **Landing (AeroCore hero).** "Warm all winter." sits in front of the 4K thermostat cut-out and "Cool all summer." sits behind it. The eyebrow gives trade and town, with the 5.0 / 7 Google rating (counting up), plus Call and Book in the frosted header. The entrance sequence is AeroCore's. The cut-out is sized from its natural aspect ratio, measured at load.
2. **Cinematic chapter "Into the thermostat"** (a pinned stage, 6.5 screens long):
   - The scroll acts as a camera that pushes toward the thermostat's round display. The front line passes the lens, and the back row and the rating fall away.
   - The thermo film crossfades in under the cut-out at a matched framing. The display ring lands on the film's ring.
   - The film keeps pushing into the ring (camera move, nearest frame).
   - The burners film first appears inside the display: soft, coming out of a blur drawn in the canvas, and fading in.
   - Then it opens through the ring's own circle: a `clip-path: circle()` anchored at the ring centre that grows to full screen. A warm halo rides the circle's edge.
   - The burners then light, blending neighbouring frames because the camera is locked.
   - Four know-how captions ride the films, each rising out of a mask, with a source link: T1, U6a, U6c and U6d from `research/hvac-knowledge.md`.
   - On exit, the chapter steps back and fades while the pain stage rises over it.
3. **Pain stage (Shinta), with the motion unchanged.** "It usually starts with a house that doesn't feel right." is pinned. Near-black heat rises from below as the five messages drift past, then cool air falls from the top and "Then you call Aneudy." settles in. The cool layer takes the band's exact colours at hand-back, so the release has no seam.
4. **Google review (Shinta word reveal).** Jaime Garay's review, word for word. Paula's review is used in the logo lock.
5. **Services scroller (AeroCore).** "Everything that keeps your home comfortable." The card follows the reader, and the dark "What you can count on." band rises while the services scale back. Photos use the exposure rise. The bento holds the I M review and a "Prefer to text?" card (`sms:`).
6. **Know-how (Shinta folder tabs as trays).** Cooling 3× (H1+H2), Heating 95¢ (U2), Air & comfort 20–30% (D1) and Upkeep 10 and 15 years (X6). Each tray has one idea, one number and a source link. On desktop the trays are a sticky stack pushed home; on phones there is a tab row with one tray.
7. **What it costs.** One short line.
8. **Logo lock (MVN).** The ice half comes from the left and the flame from the right. They lock as Paula's sentence reaches full size, then warm light rises from the flame and hands back to the band.
9. **More reviews.** Nora (excerpt), Yabreisy and Rosa on AeroCore's review rows.
10. **Where we work.** "Based in New Britain, Connecticut." The frame shows a New Britain locator (true coordinates).
11. **FAQ (4).**
12. **AeroCore footer** with the giant wordmark.

**Image method: exposure rise.** The picture fades up out of deep shadow (opacity, plus a 1.05 → 1 settle) while a soft light band (a translated gradient) crosses it. In page sections it is scroll-scrubbed. On a service row or tab change it is time-based. Nothing uses a shutter.

**/book.** The company's own 5-step flow (the skill's `book.js`) in AeroCore's look. It is labelled as a demo. The sample openings are Monday to Friday, inside the real hours.

## The real media (installed 2026-12-11) and how the chapter uses it
- **Cut-out:** `../img/dial-hero-thermostat.webp` (198 KB). It is made from `r4-hero-thermostat.webp` with the keyed contact shadow removed and cropped square to the disc. In its place, `.cut::before`/`::after` draw a clean, soft, elliptical shadow (static gradients, no filter). `DIAL.cutout.round` is the fitted orange ring: x .4998, y .499, r .365.
- **Thermo film:** `DIAL.ring.d` / `ring.m` are least-squares fits of the orange ring every 6 frames of the real film. The centre holds at the middle and the radius grows from .071 to .263 of the width on desktop and from .226 to .832 on phones.
- **The hand-off**, solved once per screen size:
  - The cut-out's ring grows to 1.15× its resting size.
  - The film enters at the first frame whose ring matches that size within `zoomMax` 1.3. That is frame 0 on phones and frame 44 on desktop.
  - During the push the page zoom eases from at most 1.3 down to 1, so the film stays sharp. The HD 1920/1080 layer swaps in once the base frames are in.
  - The push stops when the ring's diameter fills about 94% of the short side: frame 119 on desktop and about frame 54 on phones, so the circle reveal still reads on a narrow screen.
- **Burners (pick 2a)** open through the ring's circle at s 2.55–3.75, then play frames 0–119 over s 3.45–5.6. The igniter glows under "Before the flame", the brief orange tips come under "The flame", and the steady blue under "Then the air". On exit the chapter dissolves into the baked `endblur` still (opacity only).
- **Loading:** WebP base frames (`webpPattern`), with JPG only if a WebP test image fails to decode. Order: thermo base (coarse to fine), then burners base, then the thermo HD layer, then the burners HD layer.
- **Retuning:** if a film is regenerated, refit `DIAL.ring` (the `?probe` readout draws it in green on the film) and the page re-solves the hand-off by itself.

## Opening fix (2026-12-11)
- The ghost ring inside the burner circle came from the edge-glow element. Its gradient used the default `farthest-corner` size, so the bright band sat at about 0.7 of the circle's radius.
- It is now `circle closest-side`, with the only glow a thin warm line on the circle's own edge. That glow fades out over the first 70% of the circle's growth.
- The blur-to-sharp is one uniform canvas mix across the whole disc.
- Before/after (desktop and phone, WebKit with Reduce Motion for the phone) at the start (2.8), middle (3.1/3.3) and end (3.65) of the opening are in `opening-fix/`.
- scroll-jank (1 run): 0 layout shifts; worst gaps 42 ms on desktop Chrome and 41 ms on WebKit, both under 50 ms.

## Gate (2026-12-11, real media)
- **scroll-jank.mjs** (RUNS=2): 0 layout shifts in every run. Stalls over 40 ms: one 43 ms gap in the WebKit iPhone run 0 at the start of the chapter; none in any Chrome run. All are under 50 ms.
- **idle-survey.mjs:** 0 draws/s at 21 of 23 stops; 1 at one stop. The services/stats stop read 6 while its row exposure-rise and counters were finishing (visible motion).
- **Fast down-and-back** (14 stops, 6 of them in the chapter; Chrome desktop and WebKit phone with Reduce Motion): every chapter stop is pixel-identical (0.00%). The rest differ by at most 1.62% from a slight band shade.
- **Checks:** 0 console errors, 0 broken images, no overflow at 393 px. Words: 671 on desktop, 589 on phones. /book passes booktest (both devices).
- **Screenshots:** `premium-d-*` (Chrome 1512x900) and `premium-m-*` (WebKit 393x852, Reduce Motion). The best four are `shot-1-landing.jpg`, `shot-2-handoff-mid-zoom.jpg`, `shot-3-ring-fills-the-screen.jpg` and `shot-4-burners-through-the-ring.jpg`.

## Still open
- The map is a New Britain locator, not the Flow satellite coverage map, because the towns are not in the ledger. A TODO comment marks it.
- There is no chat agent on this mockup.
- Not run in the iOS Simulator (shared, per instructions) or on a real phone.
- Photo permission is still open.
- The know-how facts are general education from `research/hvac-knowledge.md`. None of them is a company claim.
