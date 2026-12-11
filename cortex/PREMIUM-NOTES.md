# Cortex (demo A, x-041 Scrolltide Cortex): premium pass, 2026-12-10

## The signature HVAC motion: "The page thaws"
- **The film is the clock.** The frost film still turns with the scroll. While frost becomes his mark, the glass UI stays cold: a blue-white tint on the frosted header. As the flame warms the mark (film progress 0.50 to 0.86), the header crossfades to warm amber. A warm under-glow rises over the film, and the open menu warms too. All of this is opacity on separate layers, with no colour animation.
- **The header thermostat.** A readout in the glass header ("Inside · cold / warming / comfortable") rolls from 58° to 70°.
  - The digits are odometer strips moved only with `transform`. Each whole degree clicks over in the last third of its step, like a dial.
  - Its accessible name and tooltip say it illustrates a house warming up and is not a measured reading. There is no visible "illustration" label, because the owner digest forbids one.
- **The header hairline is the thermometer.** It fills left to right from ice to flame (`scaleX`) with the heat. Scroll back up and the house cools again.
- **The pane fogs, then each chapter condenses in.** At the end of the film the clear frame crossfades into its pre-blurred twin (scrubbed, 0.90 to 1.00), while the film pushes in a little further.
  - Each content pane then arrives in sequence. It uncovers from below (clip-path), its photo settles from scale 1.12 to 1, and a baked frosted twin of that photo fades away, so the pane goes from frosted to clear.
  - This applies to the services photo (its frosted twin follows the active row), the About photo, the four proof tiles (white frost clears, then each figure counts up) and the map pane.
- **On phones:** the same film, timings, thermostat (digits only; the label is hidden for width), hairline, fog and condense sequences. Everything except the film, hero dissolve and header readout runs on CSS view timelines, so it tracks the iPhone scroller 1:1, and all of it runs with Reduce Motion on.

## What changed, section by section
- **Motion grammar:** reveals use `cubic-bezier(.16,1,.3,1)` and scrubbed handoffs use `cubic-bezier(.65,0,.35,1)`. Every content reveal is a CSS scroll-driven sequence (reversible), not a fade-up:
  - headings rise line by line out of `overflow:clip` masks;
  - paragraphs and quotes wipe in with clip-path;
  - hairlines draw;
  - labels fade;
  - blocks dissolve as they pass under the glass header (Cortex's "dissolve through glass").
- **Header:** the thermostat, the thaw tint layers and the thermometer hairline are new. The band darkens smoothly after the hero instead of switching class. Call sweeps to a hotter orange on hover and Book sweeps to ice cyan; the burger rotates on the same curve. Phone "Book online" reads "Book" for width.
- **Hero:**
  - On load, the film settles from 1.08 while headline words rise from masks (delays of 0.5 s or less) and the sub-line wipes in.
  - The rating flips from blank to 5.0 and 7, so no false figure ever shows.
  - The Cortex dissolve is now a crossfade with a pre-blurred twin of the column (text-shadow painted once), with no live `filter`.
  - The vertical scroll hint was cut (Chanel rule; it was the reference's watermark slot).
- **Statement (Paula's review):** it now runs on the film's own CSS scroll timeline. Its words rise one by one, and it lifts out before the flame. This removed 14 layout shifts the old JS version caused.
- **Services:** the photo pane condenses in and the active row's hairline draws in an ice-to-amber gradient. Descriptions were trimmed to one short line each. The "07" was dropped from the label, because the proof tile already says 7.
- **Proof tiles:** frosted, then clear, then the figure counts up. The count is time-based, so the page can never rest on a passing number, and it re-arms when the tile drops back below. The tiles drift at different depths.
- **Reviews:** two quotes in edge columns, with drift at two depths, hanging opening quote marks, drawn hairlines and wipe reveals. Paula's statement is the third review on the page.
- **How it works:** the Cortex "CREATE / LIMITS" poster is now a pinned chapter, scrubbed in both directions. "Call / or text" and "Comfort / restored" rise; the four steps arrive one by one with their hairlines; then the chapter lifts away. "What it costs" became step 03, which removed a repeated sentence.
- **About:** the photo condenses in and the text wipes in.
- **Service area:** the map pane uncovers and its frost clears.
- **FAQ:** rows draw and rise.
- **Footer:** the slab rises with the scroll (scrubbed, scale 0.95 to 1) as the warmest point of the page, with its under-glow growing. The blurred wordmark arrives on time after it settles (WAAPI, not a class toggle). Footer links have an underline draw.
- **/book:** the same warm glass header with a full thermometer hairline, and the warm last frame of the film settling from 1.08. "Book a visit" rises from masks, and the copy wipes in.
- **Words:** cut from about 500 to 445 (desktop) and 439 (phone) visible words.
  - Footer hours were dropped; they are in the FAQ.
  - The FAQ answers are tightened, and the JSON-LD matches the visible text.
- **New baked stills:** `../img/cortex-frost-*.jpg` (7 frosted twins, 480 px, 8–11 KB each).

## Gate numbers (2026-12-10, local 127.0.0.1:4701)
- **scroll-jank (RUNS=2):** 0 layout shifts and 0 stalls over 40 ms in every run (desktop Chrome, phone Chrome, WebKit iPhone with Reduce Motion).
  - Earlier runs saw occasional 100 ms frames mid-film with no script, style or render time. That happened while about six builders shared the machine (load average about 7). The final runs and three further fresh-browser traces were clean.
- **Idle survey:** 0 draws/s at every stop.
- **Words:** 445 desktop, 439 phone.
- **Errors:** 0 console errors on home and `/book` in Chrome and WebKit.
- **Overflow and images:** scrollWidth equals the width at 393 and 1512; 0 broken images.
- **Film:** the frame rises 0 → 95 and falls back to 0 in WebKit with Reduce Motion on. After repeated fast passes down and up, every scrubbed state matches a fresh visit (thermostat back to 58°, hero opacity 1, ghost 0).
- **Fresh loads:** 5 of 5 Chrome loads end with every hero entrance in its final state.
- **Cut-off text (cropscan):** 0 real cut-offs. Its 320 flags are reveal masks before the word rises: the quote words before their range, and hero words while the intro is still playing.
- **Phone services section:** 994 px tall.
- **/book:** opens from Book, Call is `tel:+14752284977`, Back returns home, no overflow.

## Couldn't reach / open for Bobby
- **iOS Simulator not run.** The one booted simulator is shared with the other builders. Coverage so far is Playwright WebKit only, and a real-phone check is still needed.
- **Proof figures repeat the hours.** The "6 days a week" and "7am" tiles (the brief's proof figures) overlap with the FAQ hours answer.
- **Chat slot.** This demo still has no chat slot.
- **Film frames are provisional.** The heat timing (0.50 to 0.86 of the film) is tied to the current frames and will need a check when the real film lands.
