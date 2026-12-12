# Variation G, "Inside the furnace" (round 4, 2026-12-10; round 6 upgrade 2026-12-11, see the end)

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


## Round 6 (2026-12-11): Bobby picked this version; upgrades per `../BRIEF-6.md`
Backup of the reviewed version: `../../backup/pre-r6/season/`. Served locally at http://127.0.0.1:4771/season/ (from `mockups/`).
`units/` is built by another worker; this page only links to it (`units/`, `units/#furnace`, `#boiler`, `#heat-pump`, `#mini-split`; **check those anchor ids against units/ when it lands**).

### New home order and how each part works
1. **Landing (unchanged):** same cut-out, sandwich, entrance, 5.0 from 7.
2. **Arrival (replaces the vent zoom).** One pinned stage (`.cin`, 430lvh). Phases in screens: `PH = { zs 0.22, me 1.9, ce 2.4, se 3.3 }`.
   - With the real film (`r6-arrive` in `../img/films-r6.json`, `provisional:false`, n 120, HD 1920): a **match cut**. The landing cut-out moves onto the furnace of frame 0 (its rect comes from the manifest's `startRect`, fractions of the 16:9 frame; the phone rect is derived for the 9:16 window centred at x 0.5: `(x − 0.3418) / 0.3164`), frame 0 fades in under it (they are the same picture, so the change is invisible), then the film is scrubbed to the end of the stage (nearest frame, no blending: the camera moves). Desktop: the unit settles left of centre and the words sit on the right. Phones: the camera also **tilts up** 30% of the screen (the frame's top row is stretched upward as sky), so the words sit in the sky above the unit.
   - Without a playable film (`provisional:true` or n < 2): the cut-out itself glides to the left side (desktop) or bottom-right (phone) with a soft light sweep across the casing (a 180px white silhouette, `source-in` gradient, drawn at 30% opacity) and keeps a slow drift, so nothing freezes.
   - Words (≤ 45): "Climate Home Solutions / Heating and cooling, run by its owner. / Aneudy Tavarez runs it. Furnaces, boilers, heat pumps, central air and ductless mini splits, installed and repaired. / Why people call him: he answers, comes quickly and quotes fast. From his Google reviews". Masked line rise in, hold, rise out; never on a panel. Then the existing step-back (the whole stage scales down toward the header, rounded, fading) reveals the pain stage.
3. **Pain stage + "Then you call Aneudy."**, 4. **Jaime word by word:** unchanged code and copy.
5. **Services, locked.** `.svl` = a sticky pin (`100svh`) + 8 snap slots (`.svl__slot`, `--step: 72svh`, last one 100svh) + the readout, all in one wrapper so the pin stays while the readout rises over it.
   - `html { scroll-snap-type: y proximity }`; only the 8 slots have `scroll-snap-align: start; scroll-snap-stop: always`. Nothing else on the page snaps (films glide).
   - Touch flicks are held natively by `scroll-snap-stop`. Wheels and trackpads send a stream of events that can carry past several slots, so inside the stage a wheel gesture is turned into exactly one step (`scrollTo` smooth to the next slot; the rest of that gesture, including trackpad momentum up to 1.4 s, is swallowed). Entering from above lands on the first service; up from the first or down from the last leaves normally.
   - Season order (`?season=heat|cool`, else this visit's choice, else the date: Oct–Apr heat): heat = furnaces, boilers, heat pumps, mini splits, ductwork, thermostats, repairs, A/C; cool = A/C first, furnaces and boilers last.
   - Each step: photo (iris-in as before), name, one line, **Book this** (pre-filled `book/?system=…`; repairs → `need=Tune-up`), **How it works** (only where a unit page exists), `01 / 08` and a progress bar that glides with the scroll. Desktop: the right stack is a "Service 01 / 08, Next: Boilers" meter and the "Not sure what you have?" photo card → `units/`. ≤ 1080px: one card; the 8-row list becomes a two-column compact index on ≤ 760px (short names: "Mini splits", "Repairs, upkeep").
   - Measured: the stage ends exactly at 660 / 640 / 852 on 393×660, 360×640, 393×852, and at 720 on 1280×720; nothing clipped.
6. **What you can count on (readout).** Dark band over a pre-blurred photo (`r6-frost-stats.webp`, from `../img/furnace-plenum.jpg`, Gaussian 7px, colour 0.7, made once with PIL) under a navy tint at 80–93% (owner recipe 18). Four cells: **6 days** (gauge M–S, Sunday unlit; "A week, from 7 AM", Mon–Fri 7–6 · Sat 7–2), **3 fuels** (Gas · Oil · Electric), **8 services**, **1 number** (to call or text). Each digit is a masked 0–9 column rolled to its value on the scroll timeline (staggered per cell); the gauge segments draw one by one after it. Facts: ledger rows 7, 13–15, 4. The rating and "6 of 7" are not here.
7. **Why people choose him (trays, mechanics unchanged):** Owner (business card, "6 of 7 Google reviews mention him by name"), Quick (Nora: "He came that day and had a quote to me within 24 business hours."), Quotes ("Straight answers, in plain words.", Dontay S. on Yelp, January 2025, as written in the ledger), Done right (his Navien combi boiler job photo, "5 equipment brands in his job photos: Bryant, Navien, Mitsubishi, Samsung, Bosch", ledger row 17).
8. **Inside the work (the burners, moved here).** Second pinned stage `.wk` (680lvh), opens like a lens (rounded inset → full screen, scrubbed). `WP = { pe 1.5, be 3.1, de 3.7, ce 5.6, end 5.8 }`: `r6-panel` (furnace front → panel off → in to the burners) → `r4-burner` (neighbour-blended) → "Follow the air" blur-dissolve (kept) → `r4-duct` (DUCT_MAP kept) → "What's inside yours, and what to listen for." + **See how every system works** → `units/`.
   - Until `r6-panel` is a real film (it is still `provisional:true`, n 1): its still (the furnace front) is shown with a slow push toward the burner door, then the blur-dissolve into burner frame 0. When the film lands, it plays and blends straight into burner frame 0 over its last 8%; no code change.
   - Captions are now what the homeowner can notice or do (sources from `../../research/hvac-knowledge.md`): X5 tune-up checks (ENERGY STAR checklist), U6c "lights then stops → lockout, time to call" (Bryant 912S), U7/U9 CO alarms (CPSC), D1 "weak air from one vent? often the ducts" (ENERGY STAR), D6 + D7 interval "bills up? check the filter first" (ENERGY STAR / EPA), D7 MERV 13 (EPA). No claim about what the company checks.
9. **Cost** (kept), 10. **Logo lock + Paula** (kept).
11. **Reviews, full screen.** `.rvx` pinned (4 × 92lvh + 130lvh). Each review has a full-bleed backdrop that cross-dissolves and settles 1.08 → 1 with the scroll; a large glass card on top. The glass is the backdrop drawn into a 96px canvas once (cover-fit to the stage) and upscaled by the browser (a real, deep blur; no `backdrop-filter`, no live filter), positioned so it lines up exactly with the backdrop and given the same opacity and scale every frame. The tint is computed from the lightest spot under the card so the background luminance stays ≤ 0.1 (white text ≥ 7:1, the amber stars ≥ 4.5:1); measured tint 0.5–0.7. Reviews (each once on the page): Yabreisy, Oscar (translated from Spanish by Google, said so), Rosa, I M (excerpt, verbatim). Top bar: Google mark, "What customers wrote on Google", "Read them all"; the rating and count stay only in the hero (one fact once per page).
   - **Backdrops:** the page asks for `../img/r6-rev-N-{d,m}.webp` once `films-r6.json` lists them as `"r6-rev": ["r6-rev-1", "r6-rev-2", "r6-rev-3", "r6-rev-4"]` (order = review order: snowy dusk, autumn porch, summer yard, spring). Until then it uses warm stills from the r5 house films (winter house dusk, its warm living room, summer house, its living room); a listed file that fails also falls back to them. Generated scenes, never captioned.
12. **Where we work:** the real Flow map (`../img/r5-map-d.webp`, `-m.webp` ≤ 760px at 4:5), iris-in plus a slow settle 1.12 → 1; label "New Britain" beside the mark. "Not sure we cover your town? Call or text."
13. **FAQ (4):** unchanged. 14. **Footer:** ported from round 5's `cutaway/` footer (the one in Bobby's screenshot): Call or text line, Pages (Services, How systems work, Book online), Reach us (Text, Email, Instagram), the moving logo film `r5-logo` scrubbed as it arrives (from `films-r5.json`), the giant wordmark rising letter by letter, legal line and the demo note.
- **Line masks:** `.ml` padding is now 0.13em / 0.18em (was 0.08 / 0.16) so a resting line's whole text box sits inside its mask; glyph positions are unchanged (the margins compensate). Same on /book's headline (0.22 / 0.22). The pain stage's two right-hand cards use `min(…, 100% − width)` so they stay on screen at tablet widths (desktop positions unchanged).
- **Header:** Services · Why him · How it works (`units/`) · Reviews, Call + Book. No Heat | Cool switch: at 393 it would crowd Call, Book and the menu, so the season comes from the date or `?season=`.
- **/book:** the header gets the same links on desktop; the same footer (logo film scrubbed, wordmark rising once in view). Flow unchanged.

### Rules kept
Only transform / opacity / clip-path move. No live filters on big layers (every blur is a canvas made once, or a baked file). 2D transforms in every sticky stage. Nothing is gated behind Reduce Motion (all tests ran with it on in WebKit). No infinite animations. Inputs 16px (the file picker on /book is 13px; it does not zoom on iOS). Each review and each fact once on the page (`fact-repeats.py`: 0).

### Gate (2026-12-11, port 4771; Playwright from `~/starwell-si-site/qa`)
- **scroll-jank.mjs, RUNS=2:** desktop Chrome 0 layout shifts / 0 stalls over 40 ms (2 of 2); phone Chrome 0 / 0 (2 of 2). WebKit iPhone + Reduce Motion, re-run alone (another session's jank runs were hammering the machine during the first pass): 3 runs, 0 / 0 / one 42 ms gap, none over 50 ms. For the WebKit pass only, snapping is switched off by the test (WebKit pins a scripted `scrollBy(0, 30)` to a `scroll-snap-stop` slot, so the scripted walk can't get through the services; a finger or wheel is not affected).
- **idle-survey.mjs:** 0 draws/s at all 36 rest stops. (One stop drew 25/s while burner HD frames were swapping in; frames now repaint only when the one on screen changes, then 0.)
- **Services fast-flick test** (from the review above the stage, 10 flicks): Chrome touch fling 393×660 with Reduce Motion, Chrome wheel burst 1512×900, WebKit wheel burst 393×660 with Reduce Motion: every flick landed on the next service, all 8 visited, in 2 of 2 runs each; the next flick after 08 leaves the stage. Header links (#why, #reviews, #services) cross the stage and land exactly, Chrome and WebKit.
- **Stage fit:** 393×660, 360×640, 393×852, 768×1024, 1280×720, 1512×900: the pinned stage ends at the screen's bottom edge, nothing clipped inside the card.
- **Fast forward and back** (16 stops; slow walk vs a jump from the bottom vs a jump from the top): Chrome 1512 0 stops over 1% (max 0.22%). WebKit 393 + Reduce Motion: 4 over 1% (max 5.5%), all the same state: a service photo still finishing its 1.4 s settle, and the arrival frame swapped to its HD twin. Nothing half-revealed.
- **Errors and pages:** 0 console errors, 0 failed requests, 0 broken images on home (Chrome 1512, WebKit 393) and /book; scrollWidth equals width at 1512, 393 and 360. `fact-repeats.py`: 0.
- **cropscan.mjs** (home + /book, Chrome and WebKit at 1440, 820, 393, 360, menu and booking steps): 0 at rest. The stock scan also lists line masks mid-rise; the copy used here skips text whose line is still moving and counts it once the line is at rest.
- **Words (main, all trays and all four reviews counted):** about 915. Higher than round 4 (697), because the arrival, readout, trays and four full reviews are new; each screen still carries one idea.
- **Screenshots:** `r6-d-*.jpg` (Chrome 1512×900) and `r6-m-*.jpg` (WebKit 393×852, Reduce Motion), every new part; `r6-m-services-393x660.jpg` and `-360x640.jpg`; `book/r6-*-book-footer.jpg`.

### Not verified / open
- **iOS Simulator not run** (this session is unattended; the simulator tool refused). The services lock on a real iPhone relies on native `scroll-snap-stop: always` (supported in iOS Safari 15+); please flick it on a real phone.
- `r6-panel` is still a provisional still: the work chapter pushes in on it and blur-dissolves to the burners until the film lands.
- Review backdrops: waiting for `r6-rev-*`; add `"r6-rev": [...]` to `films-r6.json` when they exist.
- `units/` anchor ids are guessed (`#furnace`, `#boiler`, `#heat-pump`, `#mini-split`).
- Yelp rating is not shown (ledger row 9: average unverified). The review bar has no number because the hero already carries 5.0 from 7.


## Round 7 (2026-12-11): new landing unit + three opening films (`../BRIEF-7.md`, "Landing")
Backup of the round 6 page: `../../backup/pre-r7/season/`. Only chapter 2 changed (plus two load-timing fixes further down, no look change). `units/` was not touched.

### What changed
1. **Landing unit:** the hero cut-out now comes from `../img/films-r7.json` → `"hero"` (`r7-hero-2400.webp` when the chosen opening film is real, since it is never drawn larger than the landing; `r7-hero.webp` 4K for the provisional push; then the PNG; then the old r4 furnace if the manifest or files are missing). The manifest is fetched by a one-line script in `<head>` so the hero request starts at once (the r4 preload is gone). Same AeroCore sandwich, title, rating, header, entrance. The body edges for the sandwich are re-measured from the alpha at load (now per row), and the cut-out is drawn from a decoded `ImageBitmap`.
2. **Three opening films, `?open=a|b|c` (default a; a missing entry falls back to a):** `r7-open-a` the door, `r7-open-b` the control window, `r7-open-c` the unfolding cabinet. One pinned stage, now `560lvh`. Phases in screens: `PH = { zs 0.22, m1 0.56, ce 3.7, se 4.6 }`.
   - **Match cut (zs → m1):** the landing cut-out glides onto the unit's rect in frame 0, then frame 0 fades in over it (same picture). Desktop rect = the manifest's `startRect` (0.3666, 0.17, 0.2668, 0.9074). The phone rect is **measured from the phone set's own frame 0** (`measureUnit`: row edges for a first guess, then ~600 detail points of the cut-out locked onto the frame's colours, coarse to fine). The `phonePath` first centre (0.456) put the unit 0.014 of the frame too far right, so it is not used for this. Checks: on `r6-arrive` the measurement landed within 2–4 px of its recorded `startRect`, and on `r7-open-a` desktop within 2 px (0.3654, 0.1674 vs 0.3666, 0.17). Measuring takes ~0.1 s, so it runs once frame 0 and the hero have loaded, after the entrance has finished, and never mid-scroll. It is keyed per set, because the HD twin has the same geometry.
   - **Film (m1 → ce):** scrubbed, and neighbouring frames are blended, so it glides with no steps. The playhead follows a smooth curve: the journey (frames 0 → `roomFrame`) takes the first `0.35 + 0.35 × room` of the scroll (≈ 0.66), and the room takes the rest, more slowly, so the words can be read while the camera settles. The speed change is spread over 0.16 of the scroll (no kink). Phones play the `m` set, the 9:16 window of the same 4K film. The HD layer loads right after the base set, while the reader is still on the landing.
   - **Company intro (existing copy, unchanged):** rises in at the room (`roomScroll − 0.04`) and leaves at `ce − 0.3`. It sits on the room's calm side: desktop uses the manifest's `calm` side ("left" for all three), and the height (high or middle) is measured from the film's last frame as cropped on that screen. Phones measure top or bottom. Ink is chosen by contrast (dark navy on all three). Behind the words there is a soft, edgeless light (`.arr-veil`, a radial gradient, opacity only) sized to what the contrast needs plus a little for a busy wall. Measured values: a 0.23 / phone 0.30, b 0.20 / 0.38, c 0.52 / 0.67. No panel.
   - Then the **existing step-back** into the pain stage (unchanged code).
   - **Provisional fallback** (an opening entry with `provisional:true` or n < 2): the camera pushes into the compartment on the cut-out itself, exponentially. It uses `hero.door` for a, `hero.window` for b, and the top for c. Then it blur-dissolves into a bright room still (`keys.end`, else the r5 summer living room), which keeps settling 1.06 → 1 under the words. Tested before the films landed.
   - Manifest fields read (all optional): `startRect` (+ `startRect.m`), `roomFrame` or `room`, `calm` ("left" | {d, m}), `keys.end`, `hd`, `webpPattern`. Real films dropped in with no code change; the only edits after they landed were timing (the rooms come late, frames 104–110 of 119) and accepting `calm` as a string.
3. **Footer legal line:** "Demo openings to compare: A, the door · B, the control window · C, the unfolding cabinet" (links `?open=a|b|c`). The published index note for Bobby (BRIEF-7) is **not** done here: this worker only writes in `season/`, and nothing was published.
4. **Gate fixes outside chapter 2 (no look change):** the review backdrops were requested only 1.2 screens ahead, and making their glass stalled desktop Chrome for 50–83 ms. The round 6 backup does the same on today's files. Now they are requested 3.2 screens ahead, one at a time, and the glass downscale runs off the main thread (`fetch` → blob → `createImageBitmap` with resize; the canvas path stays as the fallback).

### Gate (2026-12-11, port 4771, Playwright from `~/starwell-si-site/qa`)
- **scroll-jank.mjs** (copy with snapping off for the WebKit pass only, as in round 6): `?open=a` RUNS=2: desktop Chrome 0 shifts / 0 stalls over 40 ms (2 of 2), phone Chrome 0/0 (2 of 2), WebKit iPhone + Reduce Motion 0/0 (2 of 2). `?open=b` and `?open=c` RUNS=1: 0/0 in all three passes.
  - Fixed on the way: a one-off 140–200 ms WebKit stall as the film started. The phone-rect measurement was keyed by image URL, so the HD frame 0 swap triggered a second measurement mid-scroll.
- **idle-survey.mjs:** 37 rest stops, 35 at 0 draws/s, 2 at 1 draw in 1.5 s (a single settle paint, not a loop).
- **Fast forward/back** (9 stops through the opening and step-back; slow walk vs jump from the bottom vs jump from the top): a, b, c × Chrome 1512 and WebKit 393 + Reduce Motion: 0 stops over 1% (max 0.08%).
- **Errors and pages** (whole page walked, a/b/c × Chrome 1512, WebKit 393 + Reduce Motion, Chrome 360): 0 console errors, 0 failed requests, 0 broken images; scrollWidth equals the width everywhere; one H1. `fact-repeats.py`: 0.
- **Screenshots:** `r7-d-<a|b|c>-<stop>.jpg` (Chrome 1512×900) and `r7-m-<a|b|c>-<stop>.jpg` (WebKit 393×852, Reduce Motion). Stops in screens from the top of the stage: 0 landing, 0.5 match cut, 1.2 / 1.8 inside the compartment, 2.3 room arriving, 2.6 / 3.1 words, 4.0 step-back.

### Not verified / open
- **iOS Simulator and a real iPhone not run** (unattended session). WebKit with Reduce Motion was used.
- **Calm side:** the films' rooms are fairly full (a has a framed picture and a lamp on the left wall; c has the table and plant on the left), so the words sit high-left with the soft light behind them. If Bobby wants clearer space, the room end frames would need more empty wall.
- Bobby picks one of a, b or c. The other two stay as manifest entries and can be dropped later.

## Round 8 (2026-12-11, BRIEF-8.md): opening C, information first
- **Opening:** `?open=c` is the default (a and b still work). `PH = { zs 0.1, m1 0.26, room 1.1, ce 3.15, se 3.85 }`, `.cin` 485lvh (was 560): the film reaches the room after about one screen of scrolling (was ~2.6). `OPEN_SPLIT` is now derived from `PH.room`.
- **Intro (`.arr`):** always stacked top-left (phones: under the header); the calm-side measure only feeds the probe. Behind it, `.arr-blur` shows the film's own `endblur` image (masked so the room stays sharp on the far side / bottom) plus a light wash. Lines rise as before; the four rows (what he fixes, how fast, your price, reach him) fade in one by one 0.2 screens apart. Headline swaps with the season (`.s-heat` / `.s-cool`).
- **Services:** `#sfilm` canvas (`camS`) behind the pinned stage plays `r7-open-b` (loaded as film `svcb` when the stage is within ~4 screens, HD after), scrubbed across the 8 snap slots with a crossfade between frames. The service card is frosted (backdrop-filter 16px); ≤1080px it becomes a compact card at the bottom with the job photo as a square thumbnail. The right stack keeps only the meter (with the units link).
- **Readout:** `.stats` 215lvh with a sticky `.stats__pin`; each figure rolls in 0.28 screens after the previous one (`overflow: clip` so the pin can stick).
- **Why-choose trays:** a `.pts` list of three plain points per card (facts: ledger rows 6, 7, 13–17; reviews by I M, Nora, Paula, Rosa).
- **Inside the work:** light stage; the film is a rounded window (desktop right 44%, phones top 36svh); work films load the 16:9 set on phones too (`f.wide`). Four customer steps (When you call / Repairs and upkeep / New systems / Every room), then "Curious what's inside yours?" → units/. "Follow the air" and the CO/flame-sensor lessons were removed from the homepage. `.wk` 590lvh, `WP = { pe 1.3, be 2.55, de 2.85, ce 4.55, end 4.85 }`. `sizeCam` now measures the film element itself.
- **FAQ:** `.faq__bg` full-bleed backdrop `../img/r8-faq-{d,m}.webp` (the B film's end key, mirrored), faded at top and bottom by a mask; a light wash on the text side (desktop).
- **Menu:** `.nav` z 200, `.menu` z 199 (the footer is z 100).
