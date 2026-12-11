# Premium pass: all six Climate Home Solutions demos (2026-12-10)

Bobby, after round 3: "Can we make each website variation transitions, animations, sequences and scrolls as well as look feel much more high premium, cinematic, high end, and prestigious. Yet representing HVAC in animations, scrolled features. The entire website."

One builder per demo. Each one upgrades **the whole page, top to footer, plus `/book`**, in **its own reference's language**. The six must still look like six different sites. This is a quality pass, not a restyle into one shared look.

Before starting, read in full:
- `BRIEF-2.md` or `BRIEF-3.md` (whichever names your folder). Its film contract, hard rules, photos and copy rules still apply.
- `../research/owner-taste-digest.md` sections 4 and 5 (hard "never do" list, what Bobby praised).
- `~/.claude/skills/cinematic-company-websites/references/scroll-smoothness.md`, `mobile-motion-parity.md`, `presentation-principles.md` and `owner-iteration-lessons.md`.
- Your reference: `~/reference-library-2026-10-13/refs/<id>/dossier.md` and its `rebuild/` or `build/` captures. **The reference's own best motion is the ceiling to reach.** Find every move the reference makes that your demo does not yet make, or makes cheaply, and close that gap first.
- Your demo's current `index.html` and `NOTES.md`. The pre-pass copy is in `../backup/pre-premium/<folder>/` if you need to compare.

## What "premium" means here (the bar)

1. **One motion grammar per site, used everywhere.** Pick, from the reference, one easing family and one timing scale and use them on every reveal, hover and handoff. Good defaults: entrances `cubic-bezier(.16,1,.3,1)` over 0.9–1.4 s; scroll-scrubbed moves `cubic-bezier(.65,0,.35,1)`; staggers 50–90 ms. Nothing pops, bounces or snaps in. Nothing moves faster than the reader can follow.
2. **Sequences, not effects.** Each section arrives as a composed sequence: for example the image uncovers (clip-path inset from one edge while its contents settle from scale 1.08 to 1), *then* the headline rises line by line from behind a mask, *then* the small text and the action fade in. Not "every block fades up". The generic fade-and-slide-up on every section is banned.
3. **Section handoffs.** Every boundary between two sections is designed: a colour or temperature shift, a pinned image that hands over to the next chapter, a curtain, a clip-path wipe, a scale-down of the previous chapter. Choose handoffs that come from your reference. At least the three biggest handoffs on the page must be scroll-scrubbed (reversible as you scroll back), not one-shot.
4. **Cinematic finish.** Films and big photos read like a film, not a web page: generous scale, slow settle, deep vignette and grade baked into the image files (no live CSS filters), letterboxing or a crop that tightens as the film arrives where the reference supports it, a quiet film-caption voice (small time or place stamps that are true or obviously illustrative, never claims).
5. **Prestige typography and space.** Bigger contrast between display and body, tighter display tracking, optical alignment of hanging punctuation, more empty space, fewer elements per screen, finer hairlines. Cut one accessory from every screen (Chanel rule). Fewer words is more premium: bring the home page to **350–450 words** (current pages are 500–620).
6. **Details that show care.** Buttons with a considered hover (fill sweep, underline draw or arrow nudge, taken from the reference), a header that changes state smoothly with scroll, numbers that count up when they arrive (only true numbers from the claim ledger: 5.0 rating, review counts), a scroll-progress indicator if the reference has one, focus states that match the look.

## HVAC in the motion (each demo gets its own idea; do not borrow another demo's)

The animations themselves should say heating and cooling: cold turning warm, air moving, a system switching on, a dial turning, a louver opening. Do it through colour, light, clip-paths, counters, real photos and the films. **Not** through wavy lines, flowing "air" strokes, particle snow, cartoon icons or decorative SVG squiggles (Bobby refuses those).

| Folder | Reference | Signature HVAC motion (build this; it carries the page) | Section handoff grammar |
|---|---|---|---|
| `cortex/` (A) | Scrolltide Cortex (x-041) | **The page thaws.** The frost film is the clock: as frost becomes his mark and the flame warms it, the fixed glass UI shifts from cold blue-white tint to warm amber, and a small indoor-temperature readout in the glass header counts from a cold morning reading to a comfortable one (labelled as an illustration of a house warming up, not a measured claim). After the film, each content chapter "condenses" in: its panel goes from frosted (a pre-blurred still crossfaded with opacity) to clear as it settles. | Content dissolves, rises and drifts over the fixed film (Cortex's own move), refined with masked line reveals and a slow drift parallax. |
| `mvn/` (B) | MVN Studio | **The system starts up.** The preloader curtain becomes a start-up sequence: a thin dial sweeps from cold to warm while the curtain lifts. The pinned 2800px sequence (ice half of the logo from the left, flame from the right, headline growing between) is the climax: tune its curve so the two halves arrive with weight and lock together exactly as the headline reaches full size. Photos reveal through **horizontal grille slats** (a stack of thin clip-path bands that open in a stagger, like a supply register), scroll-scrubbed. | MVN's black-to-light-grey change, plus the slat reveal on every photo. |
| `shinta/` (C) | Shinta | **Heat, then relief.** The warm paper page gets warmer as the summer film plays (the paper tone heats a few steps toward a hot golden colour), the pinned "pain" stage flips to near-black at its hottest, and when the page reaches his A/C fix the palette **cools**: a crisp cool tone washes across in one scroll-scrubbed sweep and the type settles. The folder-tab service cards stack and slide like filter trays being pushed home. | Shinta's fanned cards and folder tabs, with the warm-to-cool sweep as the big handoff. |
| `aerocore/` (D) | AeroCore (motion-126) | **Cold air rising to warm.** The page gradient is the thermostat: sky blue at the top of the page warming to sand by the footer, scroll-linked (CSS scroll-driven where supported, else one transform per frame on a tall gradient layer; never animate `background` itself). The depth sandwich (line 1 in front of the furnace cut-out, line 2 behind it) gets a slow parallax so the furnace feels like a real object in the room. The 16:9 media box grows into the full-screen crane film with exact continuity; the four chapter tabs advance with the film. | AeroCore's growing media box, bento lift-in, dark stats band arriving by scale-down of the previous chapter. |
| `orven/` (E) | Orven (motion-222) | **The louver opens.** The mini-split film's louver opening is mirrored by the page: section transitions are a single wide angled blade (a clip-path polygon) that sweeps open like a louver, scroll-scrubbed. A hairline thermometer-scale ruler runs down the left edge as the scroll-progress indicator, its ticks marking each chapter. The blur-dissolve from film 1 to film 2 (copper and frost) stays, made deeper and slower. | Orven's Swiss grid, difference type, blur-lift word reveals, the louver blade between chapters. |
| `iris/` (F) | Bakery Facilities (motion-310) | **One morning warming up.** 6:00, 6:01, 6:30: the spotlight ellipse reveals are the heating cycle starting. After the stage, the white editorial sections carry the morning on: their background shifts from dawn blue-white to warm daylight as you read down, and the time stamp in the corner advances with them. Per-character rises on the serif headlines; the script accent line writes on with a clip-path wipe. | The spotlight ellipse (reference move) and the blur-in masonry; the colour of daylight as the connecting thread. |

Use these as the brief. You may sharpen an idea, but keep it about heating and cooling and keep it different from the other five rows.

## Hard rules (unchanged, all of them bind)

- **Performance** (`scroll-smoothness.md`): animate only `transform`, `opacity`, `clip-path`. No live `filter`, `mask` or `backdrop-filter` on big layers (backdrop only on the small header and small glass panels that existed before; bake blur into stills). Measure-once geometry, skip unchanged frames. Decorative loops step at about 30 fps and stop off screen; nothing infinite on hidden or fixed layers. Images keep `width`/`height`.
- **Phones match desktop.** Every sequence, handoff and film runs on phones. No "desktop only" motion except hover. Phone sections stay compact (owner lessons).
- **Reduce Motion runs everything.** Do not gate any animation behind `prefers-reduced-motion`. Test with it on.
- **iOS:** 2D transforms inside sticky stages (no `translate3d`), CSS scroll-driven animations or sticky slots for parallax (JS-on-scroll trails the iPhone's finger).
- **Chrome entrances:** class-triggered transitions can be dropped on fresh loads; verify with `getAnimations()` and replay. Test with several fresh loads.
- **Truth only:** no new claims. Ratings, counts, license, years, prices only from `../claim-ledger.json`. Remove nothing true that's needed (first-screen trade + town + rating + Call + Book).
- No text panel or band over the hero film; no Fraunces; no pills on labels/facts/towns; no card grid by default; no auto-rotating anything; no blob shapes beyond the reference's own spotlight; no sideways-drifting or cut-off text; no photo twice; no sentence twice; no AI people as crew or customers; no grey placeholders.
- **Don't delete an effect to fix a bug.** Make it cheaper.
- Don't touch any other folder than your own (and its `book/`). Don't touch `../img/` except to **add** new baked stills (pre-blurred, graded) named `<folder>-*.jpg`. Don't publish anything; I publish.
- Film frames are still provisional. Build against the contract only.

## Gate before you report (run all; report numbers)

1. `URL=http://127.0.0.1:<port>/<folder>/ RUNS=2 node ~/.claude/skills/cinematic-company-websites/scripts/scroll-jank.mjs` from a folder with Playwright (`~/starwell-si-site/qa` has it). Pass: 0 layout shifts during scroll, no stall over 50 ms after the first screen.
2. `cd ~/starwell-si-site/qa && URL=... node idle-survey.mjs`: about 0 draws/s at rest where nothing visibly moves.
3. Screenshots, desktop 1512x900 and phone 393x852 (WebKit, Reduce Motion on), at hero, 25%, 50%, 75%, footer, plus the start, middle and end of your signature HVAC motion and of each scrubbed handoff. Save them in your folder as `premium-*.jpg` and look at every one yourself; fix what's off.
4. Scroll forward and back fast: every scrubbed sequence reverses cleanly; nothing stuck half-revealed.
5. Word count of the home page (visible text) 350–450. `/book` still works end to end.
6. 0 console errors, no horizontal overflow at 393px, no broken images.

Serve locally with `python3 -m http.server <port> --bind 127.0.0.1` from `mockups/` (pick a free port: check `lsof -i :<port>` first; use 47xx with your demo's own number).

Write `PREMIUM-NOTES.md` in your folder: what you changed, section by section; the signature HVAC motion and how it works on phones; gate numbers; anything you couldn't reach and why.
