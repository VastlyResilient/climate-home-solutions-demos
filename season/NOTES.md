# Variation G, "Inside the furnace" (round 4, 2026-12-10)

Served at http://127.0.0.1:4711/season/ (and /season/book/). Brief: `../BRIEF-4.md`, with `../BRIEF-PREMIUM.md` and `../../research/owner-taste-digest.md` §7. Built only from the parts Bobby praised, plus the HVAC layer, the new cinematic chapter and the know-how. Geist everywhere (200–300 display, 400–650 UI), AeroCore's sky-to-sand band as the spine, orange only on Call.

## Section by section (order on the page)
1. **Landing (AeroCore hero, kept):** "Warm all winter. Cool all summer." in ultra-light Geist, the depth sandwich (line 1 in front of the furnace, row 2 behind it), eyebrow with trade and town, rating that counts to 5.0 ("on Google from 7 reviews"), Call and Book in the frosted header, the same entrance (lines rise, furnace settles from 5% and 1.04). The furnace is the new cut-out `../img/r4-hero-furnace.png`, drawn on the canvas. Its height comes from its natural aspect ratio, and the left and right edges for the sandwich are measured from its alpha at load. Its soft shadow is drawn once with canvas `shadowBlur`, so the old baked PNG is not needed.
2. **Cinematic chapter (new, one pinned stage of 9.6 screens, scroll is the playhead):**
   - **Scale into the furnace** (0.22–1.8 screens): the front line rises away, the back row is eclipsed, and the cut-out comes toward you. Zoom is exponential (a camera push), focused on the louvred door. `data-focus` / `data-door` on `#film` set the door's centre and size as fractions of the image: now `0.31,0.775` / `0.50,0.25` for the 22:47 cut-out. If the furnace changes, update them, or add `"hero": {"focus": [x, y], "door": [w, h]}` to `films-r4.json` (read at runtime).
   - **Blur-dissolve into the burners** (1.8–2.5): sharp louvres → blurred louvres → blurred first burner frame → sharp burner frame settling from 1.06 to 1. Every blur is a tiny canvas made once (progressive halving) and crossfaded with `globalAlpha`. There are no live filters.
   - **Burners film** `r4-burner` (2.5–4.5): scrubbed, locked camera, so neighbouring frames blend. Two know-how captions.
   - **"Follow the air."** (4.5–5.2): second blur-dissolve (last burner frame → first duct frame) with the title held in giant light type over a soft dim.
   - **Duct film** `r4-duct` (5.2–7.7): camera move, so it snaps to the nearest frame. Three captions.
   - **Step back** (7.7–8.6): AeroCore's scale-down handoff (rounded, toward the header, fading). The pain stage is already pinned behind it, and its line fades in once the film is mostly gone.
   - Films come from `../img/films-r4.json` at runtime: count `n`, `d`/`m` folders and `pattern`. Portrait screens use the `m` set. Loading runs burner first, then duct, coarse to fine (0, last, every 8th … every frame). If a film gains `hd: {d, m}`, each frame is swapped for its HD twin after both base sets load. Canvas backing is capped at 1920 px on the long side, because the films are at most 1920.
3. **Pain stage (Shinta, motion kept):** "It usually starts with a house that doesn't feel right." pinned. The five messages drift (CSS `view-timeline`, JS fallback), near-black heat rises from below with the line turning white at its edge, then cool air falls from the top and "Then you call Aneudy." settles in. Restyled in Geist light and navy; the cards are charcoal-navy instead of Shinta's brown.
4. **Google review, word by word (Shinta):** Jaime Garay's review, scrubbed from faint to full. Paula is used by the logo lock, so Jaime goes here.
5. **Services scroller (AeroCore, kept):** "Everything that keeps your home comfortable." The bento lifts in, the rows follow the reader (8 rows: A/C, boilers, furnaces, heat pumps, ductwork, mini splits, thermostats, repairs), it holds, then the dark "What you can count on." band rises while the services scale back and dim. Photos change by **iris-in** (rounded window opening from the centre, 1.06 → 1) instead of the bottom-up wipe. The right stack holds Nora's quote (one line) and a "Not sure what you need?" card that links to the know-how.
6. **Know-how (Shinta's folder trays):** Cooling / Heating / Air & comfort / Upkeep. Each tray has a question, a two-line answer, one big number and a source link. On desktop each tray pushes the ones behind it back a step, and its photo irises open as it docks (scrubbed). On phones the tabs push one tray home, and the photo irises in.
7. **What it costs (short):** "Every home is different, so every job gets its own quote." plus "Text for a quote".
8. **Logo lock + Paula (MVN, motion kept):** the ice half comes in from the left and the flame from the right; they lock as Paula's sentence grows to full size; then warm light rises from the flame into the sand page. It uses a difference blend, and MVN's GPU warm-up layer is kept.
9. **More reviews:** I M (Bryant install, excerpt) and Yabreisy, on hairlines that draw in.
10. **Where we work:** "Based in New Britain, Connecticut." The map frame irises open: a plate with the town and its coordinates, waiting for the Flow map.
11. **FAQ (4):** quote, texting, repair or replace, whole systems.
12. **Footer (AeroCore):** giant wordmark rising letter by letter in sand.
- **/book:** the own 5-step flow (service, system, time, details, review) in the AeroCore look. Sample openings fit the real hours: Mon–Fri 7–5 windows, Saturday until 1 PM starts, Sunday closed. It is clearly a demo ("Nothing was sent"), with an .ics download and deep links (`?need=…&system=…`).

## Know-how facts used (all from `../../research/hvac-knowledge.md`, read 2026-12-10; general education, never "we")
- Captions: U6a (prepurge + pressure switch), U6c (flame sensor, "within seconds", since the 2 s figure is one Bryant model), D1 (20–30% duct loss), D6 (airflow, up to 15%), D7 (MERV 13).
- Trays: H1 + H2 (3×), U2 (95¢ / 80¢ minimum), M1 + M3 + M2 (4 indoor units), X1 + X6 (15 years).
- Each has its source as a small link. Nothing on the "Do not say" list is used (no licence, dealer, rebate-network, Manual J or test claims).

## Real media pass (2026-12-11, coordinator: films final, n=120, WebP + HD + endblur)
- **Loading:**
  - WebP base frames are used (the `webpPattern`), with JPG only if a WebP test image fails to decode.
  - Order is coarse to fine: first and last, every 4th, every 2nd, then the rest, 6 in flight, one set at a time.
  - Only the film in view plus the next one loads. On the hero just the burner base loads (7.0 MB desktop / 7.0 MB phone, instead of 14.3 MB of JPG). The duct base starts when the zoom nears the door.
  - The HD layer (`hd.d`/`hd.m`, 1920) loads after that, for the burner once you enter the chapter, then the duct, and each frame swaps for its HD twin.
  - The hero is `r4-hero-furnace.webp` (178 KB), with the PNG as an `onerror` fallback.
- **Zoom target:** it is unchanged at `0.31,0.775` / `0.50,0.25`. The WebP is the same cut-out as the 22:47 PNG (mean difference 0.37/255), and the screenshots show the louvre block filling the screen.
- **Hand-offs:** furnace louvres → blur → blurred burner f000 (dark burners, igniter about to glow) → sharp. The burner → duct blur now uses the manifest's baked `endblur` still.
- **Captions retimed to the frames:**
  - Burner: "First, the igniter glows." runs over frames 0–35 (glow, brief orange tips). "No proven flame, no gas." runs over the steady blue from about frame 44.
  - Duct: tunnel (D1), register (D6), into the room (D7).
- **Duct playhead remap (`DUCT_MAP`):** frames 0–18 use 15% of the duct scroll. The tunnel dissolve (18–28) passes in 2.5%, so it never lingers. Frames 28–119 use the rest.

## Motion grammar
Entrances `cubic-bezier(.16,1,.3,1)` 0.9–1.4 s; scroll-scrubbed moves use in-out cubic; line staggers 70–90 ms. Only `transform`, `opacity` and `clip-path` move. The scrubbed sequences are Web Animations on a ScrollTimeline (seeked from one rAF where it doesn't exist). The film, stage, trays, lock and review are one rAF on scroll that writes only changed values. Nothing is gated behind Reduce Motion; every phone test ran with it on.

## Gate (2026-12-10, port 4711)
- **scroll-jank.mjs, RUNS=2:** 0 layout shifts and 0 stalls over 40 ms in all 6 runs (desktop Chrome, phone Chrome, WebKit iPhone with Reduce Motion).
- **idle-survey.mjs:** 0 draws/s at all 24 rest stops.
- **Fast forward and back** (2 passes, jumping from the top and from the bottom, compared with the slow-scroll state):
  - Chrome desktop: 23 stops, 0 over 1% difference (max 0.12%).
  - WebKit phone with Reduce Motion: 22 stops, max 1.00%. That is one stop where the services photo is still finishing its 1.4 s settle under the frosted header; it looks identical side by side.
  - Nothing was left half-revealed. The film frame goes 0 → 95 and back.
- **Words (visible text):** desktop 697 (all four trays visible), phone 569 (one tray at a time). The film captions are counted.
- **Errors and pages:** 0 console errors, 0 broken images, 0 failed requests. scrollWidth equals the width at 1512, 393 and 360. One H1.
- **/book:** the subagent's flow test passed in Chrome 1512 and WebKit 393 with Reduce Motion (errors, urgent note, Saturday and Sunday windows, Edit links, .ics, deep links, 16px inputs).
- **Screenshots:** `premium-d-*.jpg` (Chrome 1512x900) and `premium-m-*.jpg` (WebKit 393x852, Reduce Motion), 30 stops each through the chapter, stage, trays, lock and footer. The best four are `shot-*.jpg`.

Fixes made during the gate (no effect removed):
- A 41–54 ms GPU gap in the burner blend on desktop Chrome: the canvas was capped at 1920 px instead of 2560. After that, 3 of 3 clean.
- A 175–190 ms one-off stall on phone Chrome as the services arrived (no script in the long frame): the inactive service photos were `opacity:0` but still rasterised. They are now `visibility:hidden` until they are shown. After that, 4 of 4 clean.

## Still placeholder / open
- **Films:** final (provisional:false, 120 frames, WebP + HD + endblur), wired as above.
- **Hero cut-out:** the 22:47 furnace is in. If it's replaced, re-check `data-focus` / `data-door` (one screenshot at the end of the zoom will show it).
- **Map:** the frame is a typographic plate (town + coordinates) until the Flow satellite map exists.
- **Chat agent:** not on these demos (same as the other mockups).
- **Not tested** in the iOS Simulator (shared, per instructions) or on a real phone. WebKit with Reduce Motion on was tested.
- **Photo permission** for the company's own job photos is still open (ledger).
