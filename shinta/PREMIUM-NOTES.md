# Shinta (demo C): premium pass, "Heat, then relief" (2026-12-10)

Pre-pass copy: `../../backup/pre-premium/shinta/`. Reference: framer33-shinta (dossier + rebuild). Served at http://127.0.0.1:4703/shinta/.

## Motion grammar (one, everywhere)
- Entrances `cubic-bezier(.16,1,.3,1)` 1.1–1.4 s for transforms; opacity fades `cubic-bezier(.65,0,.35,1)` 0.9 s; line stagger 90 ms, word 14 ms; every delay 0.5 s or less.
- Scroll-scrubbed moves use a cubic in-out. The reference's bouncy spring stand-in is gone: nothing pops or overshoots. The reference's tilt hovers stay, on the new easing.
- Headings rise line by line from behind a mask, with lines found from the real wrap. Photos uncover with a clip-path from the bottom while the picture settles from 1.08 to 1. Small text and actions fade in last. No block-level fade-up on whole sections.

## The signature: the page is the thermostat
One sticky, full-screen colour layer sits behind the whole page (`.climate`, inside `main`, rounded to match the page's 40 px bottom corners). Scroll changes only the opacity of its tone layers.
1. **Hero (summer film).** As the film plays, the paper warms through `#f5e7d0` to a hot golden `#efcc92`. The back cards fan wider. In the last 10 % of the runway the hero chapter recedes (scale .95, up 28 px). A small caption, "Summer, cooled", has a hairline under it that fills with film progress.
2. **The stage, hottest.** The pinned "It usually starts…" stage keeps the reference's pinned headline and its five drifting concern cards. The 0.3 s colour flip is now scrubbed: near-black heat **rises from below** (a feathered layer moved by transform, with a static ember glow baked into its gradient). A second copy of the headline is clipped at the same edge, so each letter turns from ink to white as the heat passes it. The header turns dark when the heat reaches it.
3. **Relief.** Near the end of the stage, a crisp cool tone **falls from the top**, the way cold air sinks. It is a feathered layer with a faint ice-cyan frost edge, and it sits above the concern cards, so it wipes them away. The old line lifts and fades before the cold edge arrives. "Then you call Aneudy." is revealed by the edge and settles down 30 px into navy. Once the cool layer fully covers the screen, the page tone underneath switches to cool behind it, so the cool carries on seamlessly down the page.
4. **Type settles.** Everything after relief is navy ink on the cool tone. The Google review statement goes from faint to full word by word as you read down (scrubbed).
5. **Filter trays.** The folder-tab service cards stack (reference sticky stack). Each arriving tray pushes the trays behind it back a step (12 px up per tray, scrubbed) and dims them, so the tabs stair up into an index. Its own photo settles from 1.07 to 1 as it docks.
6. **Counters.** "5.0" and "7 reviews" count up in the hero opening as the stars fill. "7 services. 3 fuels. One call." counts its 7 and 3 when it arrives. All of these figures are true and from the brief and ledger.

**Phones:** the same climate layer, the same heat rise, cold fall, line swap, review scrub, counters and footer curtain, all in the same sticky stages, with 2D transforms only. Concern-card drift uses CSS scroll-driven animations (`view-timeline`) where supported, which covers iOS 26 Safari and Chrome; other browsers get a JS fallback. The tray stack becomes the reference's compact tab row (one tray at about 664 px). Tapping a tab pushes that tray home: it slides up 36 px and its photo settles. Everything runs with Reduce Motion on.

## Section by section
- **Header:** the same frosted pill, now with a 0.6 s colour handoff. Book has an arrow that nudges on hover. Focus rings are drawn in ice blue.
- **Hero:** opening sequence: the film card uncovers from below as its picture settles, the back cards fan out from behind it, the lines rise, then the eyebrow, the star fill with the counters, the sub-line and the caption. There is a static vignette over the film card (no live filter). A guard replays the opening if Chrome drops it (checked on 5 fresh loads).
- **Proof strip:** removed. Its 7 and 3 now count up in the services heading, and its hours were a repeat of the FAQ and footer.
- **Stage:** as above. The concern cards are warm near-black, and their ✕ icon was removed (one accessory cut).
- **Statement:** the review scrub. Its eyebrow is now "Google review".
- **Services:** the trays as above, with baked graded stills: `../img/shinta-cooling|heating|room|repairs.jpg`. The repairs still is cropped below the old cartoon "Before/After" band, which now appears as two small labels in the site's own type. Tab labels read "01 Cooling" and so on. The service lines are shorter.
- **What it costs + How it works:** merged into one section, because they said the same thing. The heading is the price answer. The four steps sit on hairlines that draw in left to right, then the numbers and words rise.
- **About:** the photo is the graded still `shinta-about.jpg`, which uncovers, then the line reveal. Body copy is 13 words.
- **Reviews:** a new format (one featured review plus one beside it), so it no longer matches the steps' column format. Stars fill on reveal. Two reviews, word for word: Jaime Garay and Rosa Hernadez.
- **Area, FAQ:** line reveals. The map frame uncovers. The phone number repeat in the area section was cut to a "Call or text" link. The FAQ answer settles in when it opens. All four items start closed.
- **Footer curtain:** the reference's curtain is unchanged. Four eyebrows were cut. Links draw an underline on hover.
- **/book:** the same grammar: cool paper, masked headline rise, frosted header with Call, back link. The text is unchanged.

## Gate (2026-12-10, local 127.0.0.1:4703)
- `scroll-jank.mjs` RUNS=2: desktop Chrome, phone Chrome and WebKit iPhone (Reduce Motion) all had **0 layout shifts and 0 stalls over 40 ms** in every run. Two fixes got there. First, the tray and about photos now load and decode during idle after load, which removed a cold 175 ms stall. Second, the cool line is on its own compositor layer, which removed a 0.009 shift at the moment the stage releases.
- `idle-survey.mjs`: 0 draws/s at every stop, with 1 at two stops (single settle frames).
- Fast forward and back, Chrome desktop and WebKit phone with Reduce Motion: every scrubbed state matched the slow reference at 6 stops from above and below. That covers film frame, heat, cool, line swap, climate tones, review words, trays and curtain. Nothing was left unrevealed.
- Words (visible home text, desktop, hidden nav duplicates and the clipped headline copy excluded): **444** (phone 369). The previous version had 659.
- Console errors 0. Broken images 0. scrollWidth 393 = width at 393 px. /book loads from the Book button and returns home (Chrome and WebKit).
- Screenshots: `premium-d-*` (Chrome 1512x900) and `premium-m-*` (WebKit 393x852, Reduce Motion), covering hero, film mid and end, heat start, mid and full, concerns, cool start, mid and end, statement, trays start, mid and end (tab on phones), how, about, reviews, area, FAQ, footer, the 25/50/75 % stops and book.

## Not reached
- The iOS Simulator could not be attached because this run was unattended. A real-phone check is still needed, ideally on Bobby's iPhone with Reduce Motion on (`?probe` shows the frame and a `climate` readout).
- Film frames are still provisional; nothing about their content is hard-coded.
- The map slot is still the briefed empty frame.
