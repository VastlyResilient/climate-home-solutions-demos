# season/units/: "How your system works" (round 6, 2026-12-11)

Served at http://127.0.0.1:4761/season/units/ (static, from `mockups/`). Brief: `../../BRIEF-6.md`, section "New page: season/units/", plus the coordinator's owner lesson of Dec 11: realistic models with accurate parts, hairline leaders (no glowing rings), films that glide, and each unit opening on one of his own job photos.

Files: `index.html` (markup and CSS), `units.js` (all motion), `img/job-*.webp` (his four job photos at 1500 px, made from `../../img/r5-job-*.webp`), `NOTES.md`. Nothing outside this folder was touched, except for an appended section in `../../../research/hvac-knowledge.md`.

## The look and the motion (taken from ../index.html)
- **Shared with the home page:** Geist (200–300 display, 400–650 for UI), the same fixed sky-to-sand "thermostat" band (scroll-linked, sky on the first screen, sand by the footer), the same frosted header (Call and Book; it goes dark over the footer), navy ink, and orange only on Call and the safety rules.
- **Motion grammar:** entrances use `cubic-bezier(.16,1,.3,1)`, scrubbed moves use `cubic-bezier(.65,0,.35,1)`, and staggers are 80–90 ms.
- **Scrubbed sequences:** Web Animations on one `ScrollTimeline`, or seeked from a single rAF where that isn't supported.
- **What moves:** only transform, opacity and clip-path.
- **Reduce Motion:** nothing is gated behind it.
- **The film canvas loader** is the home page's, adapted to four stages:
  - It reads `../../img/films-r6.json` at runtime.
  - WebP base frames load coarse to fine, 6 in flight, with JPG used only if WebP fails to decode.
  - The HD layer (`hd.d` / `hd.m`) loads after the base set, but only where the canvas is bigger than the frame, and not on Save-Data, 2g/3g or `?hd=0`.
  - Only the film in view and the next one load. Films more than about 5 screens away are released.
  - Portrait screens use the `m` set, which is the 9:16 window of the same film.
  - Canvas backing is capped at 1920 px. A draw happens only when the frame changes.
- **`?probe`** shows a readout per unit: travel, frame, frames loaded, part count, fps and the worst update time.

## Page order
1. **First screen:** eyebrow "Inside the work · New Britain, Connecticut", the H1 "How your system works." (lines rise from their masks), one lead sentence, and an index of the four systems. Each index row names what you'll learn and links to that chapter. 
2. **Sticky sub-nav** (Furnace · Boiler · Heat pump · Mini split): a frosted row under the header. A dark marker slides (clip-path) to the system you're reading. Tapping a name scrolls there.
3. **Four chapters, each built the same way.** The order follows the season: October–April opens with furnace and boiler, May–September with heat pump and mini split, and `?season=heat|cool` overrides. Numbers and the index re-order to match. Each chapter has these parts:
   - **His job:** a real job photo of that kind of system (photo left, then right, alternating on desktop). It irises open from the centre and settles from 1.08 to 1. The caption names only what is visible (from `media/flow/jobs-r5.md`): "His job: Bryant gas furnace with a new galvanized plenum and return", and so on. Next to it are the eyebrow, a customer-first headline and one sentence.
   - **Taken apart (pinned, 330 lvh; 300 on phones):** the exploded film is scrubbed by scroll.
     - The stage grows from a rounded window as it arrives and steps back (rounded inset) as it leaves.
     - The film plays over the first 52% of the travel; the callouts then settle one after another and hold.
     - **Callouts:** a plain 8 px point on the part, a hairline leader drawn out to the side (rotate + scaleX), the part's name and one line on what it does. There are no rings and no glow.
     - Labels are placed once per layout, never per scroll. Each takes the side away from the centre, and flips if it wouldn't fit. Labels are stacked so none overlap, and kept clear of the header, sub-nav and tag.
     - Lettering turns light or dark from the frame's brightness under each label, measured on a 96 px copy made once per image.
     - Each line comes from `NOTES` in `units.js`: the JSON's part name is matched to a sourced line. A JSON `line` or `note` overrides it.
     - On phones the callouts show the point and the name. The one-line notes sit in the "The main parts" list under the stage.
   - **How it works:** 3 numbered steps on a hairline rule.
   - **What to look for:** 5 signs, in two columns of hairline rows.
   - **Sounds to notice:** 5 rows of Sound → Often means → What to do. "Normal" rows are green; the rest say what to do. On phones each row stacks and the action reads "→ …".
   - **Safety (gas units) or Care (heat pump, mini split):** 3 lines with an orange rule.
     - The furnace carries the gas-smell / hiss line, the CO alarm line, and keeping the area clear.
     - The boiler carries "never turn the gas back on yourself", no flammables in the boiler room, and yearly inspection.
     - Each fact appears once on the page.
   - **Close:** a different question per unit ("Hearing one of these from the furnace?", "Boiler making one of these sounds?", "Hearing one of these outside?", "Wall unit making one of these sounds?"), then **Text Aneudy** (`sms:+14752284977`) and **Book a … visit**, pre-filled for that system: `../book/?need=Repair&system=Furnace|Boiler|Heat pump|Ductless mini split`. These are values the book flow accepts (checked in `../book/index.html`).
   - **Sources:** one small line of links per unit.
4. **Footer (ported from craft/cutaway, BRIEF-6 item 14):**
   - "Call or text (475) 228-4977".
   - Pages: Services, How systems work, Book online.
   - Reach us: Text, Email, Instagram.
   - The moving logo film `r5-logo` in a rounded frame (21:8, 16:9 on phones), read from `films-r5.json` and scrubbed as the footer arrives. Phones load every 2nd frame.
   - The giant "Climate Home" wordmark rising letter by letter, the legal line and the demo note.

## Callout layout (placed once per layout, from the parts file; never per scroll)
- **Desktop, two columns:** the parts are split left/right by x (half each). Each half's labels sit in a column just outside the outermost part on that side, sorted top to bottom with no overlap. Furnace and heat pump use this.
- **Desktop, rows above and below:** used when a column wouldn't fit on screen (a unit spread wide across the frame). The labels go in a row above the parts and a row below them, on clear backdrop, centred under their part and pushed apart so they never overlap. Mini split and boiler use this.
- **Fit:** if the top part would sit under the header or sub-nav, the whole film is drawn about 5% smaller, anchored at the bottom centre. The gap is filled with the frame's own edge colours, and every frame of that unit uses the same fit.
- **Phones:**
  - Point and name, when the phone frame is a full-height window (furnace) or a tall letterbox band (heat pump).
  - Numbered points, when the unit is in a thin letterbox band (bandHeight < 0.5: boiler, mini split). The numbers match "The main parts" list under the stage, which also carries the one-line notes on phones.
- **Lettering colour:** light or dark from the frame's brightness under each label. A soft radial halo sits behind each label; there is no panel.

## Media contract (so real films and callouts drop in with no code change)
- **As delivered by the media worker (2026-12-11):**
  - Furnace and heat pump are real 120-frame films with HD.
  - Boiler and mini split are provisional: `n: 1`, with `keys.start` (assembled) and `keys.end` (exploded) as 2560×1440 stills.
  - Each unit's parts file has a `phone` block: `{mode: window|letterbox, x0, w, bandHeight}`.
  - The page reads all of this as is. Provisional units dissolve from the start key to the end key. On phones, both stills are placed exactly as the phone film frames will be cut (same window, or the letterboxed band with the frame's edge colours around it), so nothing jumps when the real film lands.
  - When the boiler and mini split films land, set `n: 120` (and `provisional: false`). Nothing else changes.
- **Film:** `films-r6.json` → `r6-x-furnace | r6-x-boiler | r6-x-heatpump | r6-x-minisplit`, with the same fields as `films-r5.json`.
  - With `n > 1`, the frames are scrubbed and neighbouring frames are blended (rigid parts, locked camera).
  - With `n: 1` (provisional), the single frame gets a slow 1 → 1.06 push so the stage never freezes.
  - If `keys.end` is set (and optionally `keys.endM` for phones), the start frame dissolves into that exploded still.
- **Parts:** `../../img/r6-x-<unit>-parts.json` is fetched when the entry has `parts` (a path relative to `img/`), or `keys.end`, or `provisional: false`. Until then nothing is requested (so no 404s), and the chapter shows "The main parts" as a list beside the film, with no invented positions.
  - **Accepted shapes:** `[{name, x, y}]`, `{parts: [...]}`, `centre` / `center: [x, y]`, or `cx` / `cy`. These are fractions of the 16:9 exploded end frame.
  - **Optional fields:** `at` (0–1 of the film, when that part reaches its place), `line` (overrides my note), and `m: [x, y]` (the part's position in the phone frame).
- **Phones:** a part can be pointed at only if its position in the 9:16 frame is known. That comes from the parts file's `phone` block, a per-part `m: [x, y]`, or a manifest `mwin: [x0, w]`. Otherwise phones show the list only.
- **Tested with stand-ins** (`qa/mock.mjs`-style route overrides, not shipped):
  - A 120-frame film (the burner film) as the furnace: it scrubs 0 → 119, HD swaps in, and the 7 mock callouts appear, flip, stack and turn white on the dark frame.
  - A provisional boiler with `keys.end`: it dissolves, then the callouts show.
  - In WebKit 393 with Reduce Motion: points and names, with the list below.

## Facts (every line sourced; general education, never "we"; nothing from "Do not say")
All IDs are in `../../../research/hvac-knowledge.md`. Earlier facts are reused (U6a–c, U7, U10, U11, B3, B4, F1–F5, H1, M1–M3, D-), and the new ones were appended on 2026-12-11 (U12–U34, B5–B23, H8–H27, M4–M21, X7–X12, sources S30–S44 and S50–S60).
- **Furnace:**
  - Steps: U6a, U6b/c, U12.
  - Signs: U14, U15, U16, U17, U18.
  - Sounds: U22, U23, U24, U25, U26.
  - Safety: U27–U30, U32–U33, U34.
  - Part notes: S10, S7, S37.
- **Boiler:**
  - Steps: B3, B6, B4/B14.
  - Signs: B9, B10, B11, B12, B13.
  - Sounds: B15–B19.
  - Safety: U31, B22, B23.
  - Part notes: S14, S41.
- **Heat pump:**
  - Lead: H1.
  - Steps: H8–H11.
  - Signs: F1/F3, H13/H14, H15, H17, H19.
  - Sounds: H21, H22, H23, H24, H27.
  - Care: X7, F5, X9.
  - Part notes: S53, S5.
- **Mini split:**
  - Lead: M1, M3.
  - Steps: M4, M5, M6.
  - Signs: M7/M8, M9, M10, M11, M12.
  - Sounds: M16, M17, M18, M20, M21.
  - Care: X10, X12, M13.
- **Caveats** (also written in the knowledge file):
  - Navien and Mitsubishi details come from one model each. The page gives no psi figure and no error-code number.
  - The 2-ft plant clearance is from DOE's air-conditioner page.
  - Vaillant is a UK maker, so its advice was put into US terms.

## Truth notes
- Job photos are his (ledger "Photos"). Captions describe only what is visible. "Bryant" is used because it is readable in the photo and listed in ledger row 17.
- **The page says "Four systems Aneudy installs and repairs."** This is backed by ledger rows 13–15: furnaces, boilers / combi boilers, heat pumps and mini splits, with installation, repair and maintenance.
- No prices, licence, dealer status, years or towns beyond New Britain. noindex. One H1. JSON-LD has WebPage + BreadcrumbList only.
- Image reuse:
  - The four job photos on this page are furnace-1, boiler-1, heatpump-1 and minisplit-1.
  - The films and stills on the stages are generated, unbranded studio models, never captioned as his work. None of his photos appears twice on this page.
  - The home page rebuild may also use r5 job photos; check across the two pages once both land.

## Gate (2026-12-11, port 4761, the real furnace and heat pump films plus the provisional boiler and mini split stills)
- **scroll-jank.mjs, RUNS=2:** 0 layout shifts and 0 stalls over 40 ms in all 6 runs (desktop Chrome, phone Chrome, WebKit iPhone with Reduce Motion). A second pass with all four stages fed 120-frame HD films and callouts (route stand-ins) was also clean in 6 of 6 runs.
- **idle-survey.mjs:** 0 draws/s at all 26 rest stops.
- **Fast forward and back:** jumps from the top and from the bottom were compared with a slow scroll at 25 stops each (opener, approach, 20%, 60% and 97% of each stage, the body, the footer).
  - Chrome 1512: 50 checks, 0 over 1%, max 0.92%.
  - WebKit 393 with Reduce Motion: 50 checks, max 0%.
- **Errors and requests:** 0 console errors, 0 failed requests, 0 HTTP errors and 0 broken images (Chrome 1512, WebKit 393 and WebKit 360). scrollWidth equals the width at 1512, 393 and 360.
- **cropscan.mjs:** TOTAL 0 (Chrome and WebKit at 1440, 820, 393 and 360).
- **Fixes made during the gate (no effect removed):**
  - The Geist web font can land after `load` and re-wrap text. That left every scrubbed range measured against the old page height (out by up to 160 px on phones). A ResizeObserver on the body now re-measures whenever the page height changes.
  - Headline masks now leave room for Geist's tall ascent, which was cut by 6 px at rest.
  - Each headline line now rises as it enters the screen, and is fully up once a third of it is in view.
- **Screenshots:** `shot-d-*.jpg` (Chrome 1512×900) and `shot-m-*.jpg` (WebKit 393×852, Reduce Motion, 2× downscaled from 3×).
- **Not tested** in the iOS Simulator (shared, per instructions) or on a real phone.

## Round 7 (2026-12-11): each unit an immersive piece you open and turn
Brief: `../../BRIEF-7.md` ("Units page"). Bobby on round 6: "very static, almost like image frames"; he wants each unit to open up gradually in 3D as he swipes, working inside, and to be controllable with swipes. Backup of round 6: `../../../backup/pre-r7/season/units/`. Only `index.html`, `units.js`, this file and the `shot-r7-*` screenshots changed.

### What the stage does now (same for all four units)
- **Two films per unit**, read at runtime from `../../img/films-r7.json`:
  - `r7-u-<unit>-open`, scrubbed by scroll over the first 40% of the stage's travel. The camera eases round while the cabinet opens in depth and the inside starts working.
  - `r7-u-<unit>-orbit` starts on the open film's last frame (seams measured 2.6–6.7 levels). It plays with the scroll from 60% to 96% of the travel.
- **Turning:** you can also drag the stage sideways to turn the unit either way within the orbit film.
  - Works with touch, pen and mouse, through pointer events. `touch-action: pan-y pinch-zoom` on the stage means a vertical swipe always scrolls the page.
  - The arrow keys turn it when the stage has focus. The stage is a focusable `role="group"` whose label explains how to use it.
  - Your finger moves a target, and the picture eases after it (75 ms). When you let go it keeps your hand's speed over the last 80 ms and slows to a stop (time constant 260 ms, top speed capped). Nothing snaps.
  - The turn adds to the scroll's own position in the orbit, clamped to the film, so dragging has no dead zone at either end.
  - Scrolling back up into the open film uses the turn up: across a 3.5% band, the turned frame fades into the open film, so nothing jumps.
  - Drag direction: dragging left plays the film forward. All four orbits are "camera moves right", so the unit follows your finger. A manifest `turn: -1` on an orbit entry would flip it.
  - A rAF loop runs only while you drag or while the coast is settling. At rest the page draws 0 frames per second.
- **Callouts** (hairline leader, point, name, one line, no rings) come in one after another as the open film ends, from 37% to 54% of the travel, from `../../img/r7-u-<unit>-parts.json`. They hold, then fade as the unit turns away from that frame, whether by scroll or drag. Turn back to that frame and they return, because they belong to it.
  - **Desktop:** the label columns now sit outside the whole unit as the end frame shows it, open doors and panels included. The unit's left and right edges are found once per image, by an edge scan of a 240 px copy.
  - **When one side has no room** (the boiler, heat pump and mini split stand off-centre), every label goes to the side with room. If neither side fits, labels go in rows above and below.
  - **Phones:** every round 7 phone film is a letterboxed band, so phones show numbered points that match "The main parts" list under the stage, which carries the names and one-line notes. No name sits on top of the unit on a narrow screen.
  - **Truth:** the parts files carry their own one-liners. The page uses the sourced line for each part, from `NOTES` in `units.js`, and uses a file's own line only for a part with no sourced line (none today). Two file lines were not used because nothing in the ledger or knowledge file supports them: "A steady green light means the furnace is happy" and "the green light means all is well".
  - **New sourced lines:**
    - Status light: "Blinks a pattern when something is wrong. Write it down before you call." (U17, S34)
    - A/C coil: "The indoor half of the air conditioner; the furnace blower moves the air across it." (DOE, Central air conditioning: https://www.energy.gov/energysaver/central-air-conditioning, read 2026-12-11; not yet in `hvac-knowledge.md`, since this worker writes only inside `units/`)
    - Boiler fan: "Feeds the burner its air and pushes the exhaust out the flue." (S41, Navien manual)
    - Heat pump service panel: "Comes off so a technician can reach the wiring and controls."
- **Hint:** "Swipe up to open · drag to turn" on touch screens, or "Scroll to open · drag to turn" with a mouse, sits quietly at the bottom centre as the stage arrives. "Drag to turn" shows during the orbit. After the first drag or arrow-key turn it is gone for good, stored in `localStorage` as `chs-turned`. Until a unit has an orbit film, its hint says only "… to open".
- **Depth in the presentation** (transform and opacity only, on one ScrollTimeline, compositor-driven in Chrome and Safari 26):
  - The whole picture eases in from a little closer while the unit opens, like a dolly: scale 1.09 to 1 on desktop, 1.045 to 1 on phones. It holds still while the callouts read, then pushes in slowly as it turns (1 to 1.055).
  - A warm key-light gradient drifts across the unit, and a faint cool shade sits on the far side.
  - The furnace gets a soft contact shadow on the floor. It is a pre-rendered sprite, drawn into the film canvas so it can never drift from the film, at positions measured on the films' own frames (`FLOOR` in `units.js`, furnace open and orbit, desktop and phone).
  - The heat pump's own pad shadow already grounds it, and the boiler and mini split hang on a wall, so they get no added shadow. **If the furnace films are re-cut, measure `FLOOR` again** (`python3 qa/measure-floor.py r7-u-furnace-open` and `... r7-u-furnace-orbit`: an edge scan of 5 sampled frames per set, then check the contact sheet it writes).
- **Phones:** the films' `m` sets are now letterboxed bands (the whole unit, backdrop padded above and below). The page fits their width, so a phone narrower than 9:16 never crops the unit's sides; any gap is filled with the frame's own backdrop colours.
- **Fallback, so the page always works:**
  - Until a unit's r7 open film is real (n > 1), its round 6 exploded film (`films-r6.json`) plays as before, with callouts from `r6-x-<unit>-parts.json`.
  - Until its orbit is real, the stage holds the open film's end (callouts stay) and there is nothing to turn.
  - Real films drop in with no code change.
- **Loader:** the round 6 loader handles two films per stage. It loads the open film, then the orbit, then their HD layers, for the unit in view, then the next unit. Films more than about 5 screens away are released.
- **Stage length:** 460 lvh on desktop and 420 lvh on phones (was 330 and 300), for the open, the callouts and the orbit.
- **`?probe`** now also shows the turn position, the orbit frame and both films' load state.

### Gate (2026-12-11, port 4761, all eight real r7 films)
- **scroll-jank.mjs, RUNS=2:** 0 layout shifts and 0 stalls over 40 ms in all 6 runs: desktop Chrome, phone Chrome, and WebKit iPhone with Reduce Motion.
- **idle-survey.mjs:** 0 draws per second at all 31 rest stops.
- **Fast forward and back:** 20 stops (20%, 42%, 55%, 80% and 97% of each stage). Each stop was reached by a slow scroll, by a jump from the top and by a jump from the bottom, then compared.
  - Chrome 1512: 40 checks, 1 over 1%, max 1.40%.
  - WebKit 393 with Reduce Motion: 40 checks, 3 over 1%, max 1.64%.
  - All four cases are the heat pump with its HD layer still arriving 1.2 s after the jump. The same stop waited 5 s came to 0.66%, which is text antialiasing. The rest are at or under about 1%.
- **Errors and requests:** 0 console errors, 0 failed requests, 0 HTTP errors and 0 broken images (Chrome 1512, WebKit 393 and WebKit 360). scrollWidth equals the width at 1512, 393 and 360.
- **cropscan.mjs:** TOTAL 0 (Chrome and WebKit at 1440, 820, 393 and 360).
- **Turning, all four units:**
  - With a mouse (Chrome 1512) and real touch (Chrome 393 mobile, CDP touch events), a sideways drag turned every unit both ways: 0.5 to 0.926 and back to about 0.1. scrollY did not move, and each settled (loop stopped).
  - A vertical touch swipe on the stage scrolled the page.
  - Two ArrowLeft presses turned it back by about 0.13 each.
  - WebKit 393 with Reduce Motion, using synthetic touch pointer events: it turns and coasts to a stop. Playwright has no WebKit touch-move driver.
- **Screenshots:** `shot-r7-d-<unit>-<00|20|42|55|75|96>.jpg` (Chrome 1512×900) and `shot-r7-m-<unit>-….jpg` (WebKit 393×852 at 2×, Reduce Motion). The number is the percentage of the stage's travel: 0 arrival, 20 opening, 42 callouts coming in, 55 callouts held, 75 turning, 96 end of the orbit.
- **Media notes for the media worker or Bobby:**
  - The mini split's first frame sits against the left edge, on desktop and phone.
  - The heat pump's open-to-orbit seam is 6.7 levels on desktop (the others are 2.6–3.8).
  - The furnace's side panel stands off for about a second (the media worker's own note).
- **Not tested** in the iOS Simulator or on a real phone. The sideways drag on a real iPhone (touch-action pan-y with a pointer capture) still needs a real-phone check by Bobby.

## Round 8 (2026-12-11): the job photo becomes the unit; labels, not numbers
Bobby asked for two changes on all four units, phones and desktop. Backup of round 7: `../../../backup/pre-r8/season/units/`. Only `index.html`, `units.js`, this file and `qa/bbox.py` changed.

### 1. His job photo turns into the unit, in place
- The separate photo block above each stage is gone. His photo now sits **inside the pinned stage, exactly where the unit stands in the open film's first frame**, in a rounded window. It still irises open as the stage arrives and settles from 1.08 to 1.
- **Desktop and wide screens (1000 px and up, landscape):** the eyebrow, headline and sentence sit beside the photo, on the side with more room. If that side is tight, the camera starts a little to the other side and glides back to centre as the unit opens.
- **Phones and portrait screens:** the headline stays above the stage, in the page, so no text ever sits over the film.
- The caption "His job: …" shows under the photo while it is on screen and fades out with it.
- Once the film shows, a small "Model" tag appears (bottom left; on desktop with the system's name). The film is never captioned as his job.
- **Timeline (fractions of the stage's travel):**

  | Travel | What happens |
  |---|---|
  | 0–0.03 | The photo holds. |
  | 0.03–0.085 | The photo dissolves into frame 0 in the same window. |
  | 0.09–0.14 | The window (the canvas's clip-path) grows into the whole stage. The headline has gone before this starts. |
  | 0.14–0.40 | The open film plays. |
  | 0.45–0.66 | The labels come in. |
  | 0.76–0.97 | The orbit film plays, and the unit can be turned by dragging. |

  The stages are longer to make room: 560 lvh on desktop and 540 lvh on phones (round 7: 460 and 420).
- The window's place comes from the unit's measured box in each film's first frame (`BOX0` in `units.js`: first and last frame, d and m sets). That box is known before any frame loads, so nothing moves when frames arrive. **If a film is re-cut, run `python3 qa/bbox.py` and paste its output into `BOX0`.**

### 2. Labels, not numbers
- Every part gets its name, a hairline leader to the part, and **one plain sentence** on what it does. The labels come in one by one as you scroll, top to bottom, and stay until all of them are on screen together.
- They hide when the unit turns away from that frame (by scroll or drag) and come back when it is turned back.
- The numbered-point mode and the visible "The main parts" list are removed. The list remains for screen readers only (visually hidden), with the same words.
- **Phones and portrait screens:**
  - After the open film, the unit glides to one side (0.40–0.44) and the labels stack in one column beside it, each with a straight hairline to its part.
  - The name runs into its sentence ("Burners: A hot igniter lights the gas here, like a match.") so each label takes fewer lines.
  - The column width is chosen so the unit is as big as possible while every label fits between the sub-nav and the visible bottom (100svh).
  - Of all possible label orders, the one where no leaders cross is used.
  - Before the orbit (0.70–0.765) the labels leave and the unit glides back to full size to be turned.
  - The gap round the smaller film is filled by stretching the frame's own edge pixels, so the backdrop carries on with no seam. This replaces round 7's 3-stop gradient.
- **Desktop:** the round 7 columns beside the unit are kept, with the same no-crossing order.
  - On a short screen, a wider label (fewer lines) is tried first.
  - If no clean column fits (for example, the heat pump at 1024×768), the unit steps aside as it does on phones.
  - The old rows above and below the unit remain only as a last resort. No tested size uses them now.
- **Plain sentences:** the `NOTES` lines in `units.js` were rewritten in everyday words, with the fact ID noted next to each line. Every line stays within `../../../research/hvac-knowledge.md` (U6a–d, U10, U17, B3–B6, B9, B10, B14, S41, H8, H9, H11, F1, F2, S53, M4–M7). Examples:
  - Burners: "A hot igniter lights the gas here, like a match."
  - Expansion vessel: "Gives the water room to grow as it heats up."
  - Air filters: "Catch dust. Rinse them every 2 weeks."
  - The parts files' own unsourced lines are still not used.

### Gate (2026-12-11, port 4771, all eight real r7 films)
- **Label geometry** (scratch `labels.mjs`, at 67% of each stage): 10 sizes were checked (WebKit with Reduce Motion at 393×852, 360×740, 375×667, 430×932 and 768×1024; Chrome at 1512×900, 1280×720, 1440×900, 1920×1080 and 1024×768). Every label of all 4 units was shown, with:
  - 0 labels overlapping each other
  - 0 leaders crossing
  - 0 leaders passing through another label
  - 0 labels under the header or sub-nav, below the visible bottom, or off the side
  - 0 horizontal overflow
- **Console errors and failed requests:** 0 and 0 (Chrome 1512, 1280 and 1024; WebKit 393, 360 and 768; `?season=heat` and `?season=cool`). scrollWidth equals the width at every size.
- **scroll-jank.mjs, RUNS=2:**
  - Chrome desktop and Chrome phone: 0 layout shifts and 0 stalls over 40 ms.
  - WebKit iPhone with Reduce Motion: 0 shifts, with occasional 41–61 ms frame gaps. These gaps also appear on the intro and plain-text sections, where no film runs. The round 7 backup, measured the same way on the same machine the same day, gave max gaps of 56–61 ms (round 8: 45–56 ms). They look like runner noise, not a regression.
- **idle-survey.mjs:** 0 draws per second at every rest stop, except two stops measured while the next unit's films were still loading. Re-measured after the load finished, those two stops showed 0 canvas draws.
- **Fast scroll:** a flick top → bottom → top left no stuck state: at the top the photo was back at opacity 1, the headline at 1, and 0 labels showing. Each stop was compared when reached by a jump from the top and by a jump from the bottom:
  - Chrome: 24 stops, 6 over 1%.
  - WebKit: 24 stops, 2 over 1%.
  - Every difference is the HD layer still arriving: the same stop changes by 4% on its own over 5 s, and after the wait it matched to 1%.
- **Turning:** dragging works on all four units, at the label hold and in the orbit, with a mouse (Chrome 1512) and with real touch (Chrome 393 mobile, CDP touch events). The page did not scroll, the labels hid while the unit was turned, and the motion coasts to a stop within 2 s. `run()` is unchanged from round 7.
- **Screenshots:** in the session scratch folder, not in this folder.
- **Not tested:** the iOS Simulator and a real phone (the sideways drag on a real iPhone still needs Bobby's check).

### Known flaws
- On a phone the unit is smaller while the labels read than at full size: about 190–220 px wide on a 393 px screen, and smaller still on 360×740 (the heat pump is about 150 px). Seven sentences need that room. The unit returns to full size for the turn.
- Labels on phones are run-in text in a column about 140–170 px wide, so most take 3–4 short lines.
- Parts on the far side of the unit from the label column get a long leader that crosses the unit: the furnace's status light and the heat pump's service panel on phones. No leaders cross each other.
- The mini split's first frame still sits against the left edge (a round 7 media note), so in the photo window on phones and desktop the model is cut by the window's left edge until the window opens.
- With JavaScript off, the photo window has no size (the page is still readable; the films need JS anyway).
