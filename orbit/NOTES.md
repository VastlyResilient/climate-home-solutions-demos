# Variation H: "Around the heat pump" (round 4, 2026-12-10)

Local: http://127.0.0.1:4712/orbit/ (served from `mockups/`). `/book`: http://127.0.0.1:4712/orbit/book/. Not published.
Brief: `../BRIEF-4.md` + `../BRIEF-PREMIUM.md`. Built only from the parts Bobby loved, lifted (copied, originals untouched) from `../aerocore/`, `../shinta/`, `../mvn/` and `../orven/`, in one type family (Geist) on AeroCore's sky-to-sand spine.

## The page, section by section
1. **Header (AeroCore).** Frosted bar at the top, frosted pill once scrolled; light text over the films, the pain heat, the dark stats band and the lock. Call (orange, the only orange) + Book on every width.
2. **Landing (AeroCore hero, verbatim motion).** "Warm all winter. Cool all summer." in ultra-light Geist, eyebrow (Heating & cooling · New Britain, Connecticut), rating counting 0.0 → 5.0 (ledger: 5.0 from 7 Google reviews). Depth sandwich: line 1 crosses the top of the unit in front, "Cool all / summer." sits behind it. **The cut-out is measured from its own pixels** (opaque bounds read on a small canvas at load), so the final 4K `r4-hero-heatpump.png` (it landed at 22:47) was placed with no code change; checked on desktop, tablet and phone. Soft static contact shadow (no live filter). Entrance replays if Chrome drops it (5/5 fresh Chrome loads, 3/3 WebKit with Reduce Motion: all ran).
3. **The cinematic chapter (new, one pinned stage, ~14 screens, scrubbed both ways).**
   - **Hand-over:** as the words clear, the film window opens from the unit's own outline (clip-path inset, rounded) to full screen while the picture settles 1.06 → 1; the cut-out glides onto the unit's spot in the film's first frame (`ORBIT.match`) and dissolves into it.
   - **Orbit (`r4-orbit`, snaps to the nearest frame):** intro "How a heat pump moves heat." (H1), then four callouts pinned to parts: a dot on the part, a straight hairline, a label with its source. Outdoor coil (F1), Fan (D6), Compressor (H2), Refrigerant lines (R2). Positions come from the config, mapped through the canvas cover-fit, so they track any frame size; labels flip sides or hang below the part when they would leave the screen or run under the header.
   - **Orven's blur chain:** orbit → room (`r4-room`) is a short blur dissolve; room → copper (`r4-copper`) is the deep slow one (128 px out, 56 px in, settle 1.08 → 1). Blur is drawn into the canvas (1/8-size box-blur levels, cached), never a CSS filter. Room caption: "Ductless" (M2). Copper: "Where the cold comes from" + ice-on-lines-in-summer know-how (F4, F5).
   - **Exit:** the chapter steps back (scale .88, rounded, lifts) as the pain stage rises over it.
4. **Pain stage (Shinta, motion unchanged, restyled to Geist/page palette):** "It usually starts with a house that doesn't feel right." pinned; near-black heat rises from below with an ember glow, the line turns white as the heat passes it, five concerns drift past (CSS view-timeline where supported, JS fallback), then cool air falls from the top and **"Then you call Aneudy."** settles in. The cool tone matches the spine underneath, so it carries on seamlessly.
5. **Google review word by word (Shinta):** Jaime Garay (Paula is used in the lock, so not repeated).
6. **Services scroller + dark band (AeroCore, as is):** "Everything that keeps your home comfortable.", 7 rows (AC, boilers, furnaces, heat pumps, mini splits, thermostats, repairs), photo follows the row you read (or point at); bento lifts in; services hold, then the dark stats band (7 services · 6 days · 7am · 3 fuels, all ledger) rises over them as they step back. Photo change is now **focus pull** (baked blurred twin, sharp resolves over it while settling 1.04 → 1), not the bottom-up wipe. Bento quote: Rosa Hernadez. The old "What it costs" card became "Rather text?" (sms link) so price isn't said twice. Band review: Yabreisy Martinez.
7. **Know-how folder tabs (Shinta trays, used for know-how):** Cooling / Heating / Air & comfort / Upkeep. Each tray: one idea, one big number, sources as footnote links. Desktop: sticky stack, each arriving tray pushes the others back a step and dims them; its number rises as it docks. Phone: the tab row, one tray at a time, tap pushes it home. Facts: Z4 + R1 (13.4 SEER2), H5 (70% at 5°F), D1/D2 (20–30%), X1 + X6 (10 yrs / 15).
8. **What it costs (MVN row):** short text beside one framed photo (Navien install, the coat-free crop), focus-pull scrubbed.
9. **Logo lock + Paula (MVN, verbatim motion):** ice half from the left, flame from the right, Paula's sentence grows between them (difference blend) and locks; her name settles; warm light rises from the flame into the next section.
10. **More reviews:** I M (Local Guide), excerpt marked with an ellipsis, link to Google.
11. **Where we work:** ledger wording + a map frame (New Britain pin and coordinates; the Flow satellite map replaces it).
12. **FAQ (4):** quote, texting, whole systems, frosted heat pump (F1–F3).
13. **Footer (AeroCore):** giant "Climate Home" wordmark rising letter by letter.
14. **/book:** the skill's 5-step flow (Service, System, Time, Details, Review) in this look; demo wording; sample openings inside the real hours (Mon–Fri 7–6, Sat 7–2: a `data-dayend` addition keeps Saturday windows before 2 PM; Sunday closed). `book.js` copied from the skill with that one addition.

Image method everywhere: **focus pull** (`../img/orbit-blur-*.jpg`, 315–420 px, 5–8 KB each, baked with PIL Gaussian blur).

## Real media pass (2026-12-11): films provisional:false, n=120
- **`window.ORBIT` retuned against the real frames** (gridded sheets of film-r4-orbit-d/-m and film-r4-room-d/-m, then every callout checked at the start, middle and end of its range on desktop and phone):
  - `match`: the cut-out lands on the unit's whole outline (cabinet + line set + cover) in orbit frame 0: d {u .52, v .565, h .625}, m {u .50, v .56, h .61}. Checked with the cut-out held at 55% over the film at the end of the glide.
  - Callouts (frames of 120): coil 17–39 (left coil face), fan 40–64 (top grille), compressor 64–90 (service panel), refrigerant lines 92–118 (copper at the valves; on phones the bare copper is outside the 9:16 crop, so the dot sits on the line-set cover the lines run in). The intro line now leaves by frame ~15 so it never overlaps the coil.
  - Room: the small wall unit gets a slow push (`roomPush` 1.16, scaled about the unit) and the "Ductless" fact is now a callout pinned to the unit (frames 4–116), replacing the bottom caption.
- **Loading:** WebP base frames (`webpPattern`), JPG only if a WebP probe fails; every 4th frame first, then fill; only the film in view plus the next one; the HD layer (`hd`) starts only after that film's base set is complete and the visitor is in or next to it. Phones take every 2nd orbit frame (`phoneStride`: the 9:16 orbit WebP set is 12.6 MB, over the ~12 MB budget). Measured at rest on the hero after 6 s: desktop orbit-d 18.5 MB (120 WebP) + room 3.7 MB (31, coarse); iPhone orbit-m 6.5 MB (61 WebP) + room 2.8 MB. The hero uses `r4-hero-heatpump.webp` (866 KB) via `<picture>`, PNG only as fallback.
- `?probe` still reads film, frame and q for any later retune.

## Gate, real media (2026-12-11, port 4712)
- **scroll-jank.mjs RUNS=2:** 0 layout shifts in all 6 runs; 0 stalls over 40 ms except one 45 ms gap (desktop Chrome run 1, in the copper chapter). Under the 50 ms pass line.
- **idle-survey.mjs:** 0 draws/s at all 30 rest positions.
- **Fast down / up round trips (16 stops):** Chrome 0.00–0.13% pixel difference. WebKit iPhone (Reduce Motion): 0.00–0.97% at 14 stops. The two hand-over stops read 8–10% on the first pass because the orbit HD frames were still swapping in between the two captures. Re-run with HD already in: 0.00% at both, and the cut-out and film state were identical. Films return to the same frame both ways.
- **Words** 700 desktop, 595 phone. 0 console errors, 0 broken images, no horizontal overflow (393 and 1512).
- **Screenshots** (`shot-d-*` Chrome 1512x900, `shot-m-*` WebKit 393x852 Reduce Motion), refreshed on the real media: 01 hero, 02–03 hand-over, 04 intro, 05b coil, 05 compressor, 05c lines, 06 dissolve into the room, 07 room (push + pinned Ductless callout), 08 / 08b room-to-copper blur, 09 copper frosted, 10 exit. The rest of the page (11–25, p25–p75) is unchanged from the first pass.

## Still placeholder / open
- **Films:** real (`provisional:false`) and tuned. Not checked in the iOS Simulator or on a real phone yet.
- **Map:** the frame holds a pin and coordinates; the Flow satellite map of the real coverage is still to make (towns beyond New Britain are a ledger gap).
- **Chat agent:** not on this demo.
- **Not checked** in the iOS Simulator (shared, per instructions) or on a real phone.
- Know-how facts are general education from `../research/hvac-knowledge.md` (ids in HTML comments). Connecticut rebates (C1–C3) were left out on purpose: they only apply through Energize CT network installers, and the ledger doesn't say the company is one.
- Geist still loads from Google Fonts.
