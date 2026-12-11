# MVN demo (B): premium pass, 2026-12-10

The reference is still MVN Studio (framer21-mvn-studio). Its pieces all stay: the blur-letter curtain, the black hero, the light-grey page, the 2800px pinned meeting sequence with its difference blend, the white photo frames, the pill nav, Lenis and the black fit-text footer. This pass adds one motion grammar on top of them and one HVAC idea: **the system starts up**.

## Motion grammar (used everywhere)
- Entrances and hovers use `cubic-bezier(.16,1,.3,1)` at 1.0–1.2s. Every scroll-scrubbed move uses `cubic-bezier(.65,0,.35,1)`, mirrored in JS by a lookup table. Staggers are 70ms (110ms per headline line). Entrance delays stay at 0.5s or less.
- Section openings follow one order. The photo opens through the grille while it settles from 1.08 to 1, the headline rises line by line out of its mask, then the small text fades in with an 18px settle. The old fade-up on every block is gone.
- Hover states: header buttons fill with a sweep from the left and the phone icon tips. Text links draw their underline. Service tabs move a flame marker. Focus rings are ice blue.

## Section by section
- **Curtain (signature, part 1).** On MVN's #131415 panel, a 55-tick thermostat dial sits around the blur-letter title. A needle sweeps it over 270° on the scrub curve. Each tick lights as the needle passes, going from ice cyan through pale to amber and flame. As the dial reaches warm, the panel lifts with MVN's measured curve. The intro lasts about 2.5s, plays once per visit and is skipped with `?skip`.
- **Hero film.** Removed: the halftone-dot accessory. Added: a vignette layer that never changes. As the descent begins, letterbox bars close the frame to a cinema crop. The bottom bar carries a film caption, "Down to the boiler", and a timecode that follows the playhead (frame/24fps, so it is true). The headline, rating and sub-line keep their masked scroll staging. The rating stars fill once the curtain lifts.
- **Handoff 1, scrubbed (film to light).** The How section is a light-grey sheet with 28px rounded corners. It rises over the pinned film, which shrinks to 0.93 and dims to 60% as the sheet arrives. This is MVN's black-to-light change, done as a curtain.
- **How it works.** The four steps sit around one tall photo. MVN's tilt-in is now scrubbed (rotateX 26° to 0) and runs together with the grille.
- **About and price.** There is now one heading per row. The extra h2 and the "About"/"Price" chips are gone. The about copy is tightened with the same facts. Both photos open through the grille. The sheet ends with rounded bottom corners, lifting off the dark stage.
- **Signature stage (part 2) = handoff 2, scrubbed.** The stage starts dark, in the curtain colour: the system is off. The ice half travels in from the left and the flame from the right on the in-out curve. They begin while the stage is still rising into view and lock at 60% of the pin, at the exact moment Paula's words reach full size. Her name then settles in. Next, warm light rises from the flame as a light panel with a flame hairline at its leading edge, and turns the stage into the light page that follows. The quote is white with a difference blend, so it is light on the dark part and dark on the light part, and splits cleanly as the edge passes. Phones use a 2300px pin, desktop 2800px.
- **Figures.** These are true numbers only (7, 6, 7am, 3). They count up with an ease-out over 1.3s.
- **Services.** This is now one photo beside MVN's white card, with the seven services as tabs (icon, name, index). One line describes the selected service, which cut about 80 words. Each change opens the new photo through the grille over the old one in 0.95s, and a flame marker slides to the selected tab. The section is the page's only card section, and is about 900px tall on a 393px phone.
- **Reviews.** Three Google quotes on hairlines that draw in, with hanging opening quotes. The selection changed to Jaime, Yabreisy and Rosa, word for word and all from the brief. Each now shows "a year ago" only, since the heading already says Google.
- **Area and FAQ.** Same content and sequences. All FAQ rows start closed, and an answer settles in when its row opens. The FAQ sheet has rounded bottom corners.
- **Handoff 3, scrubbed (page to footer).** The black footer waits behind the page, which lifts off it like the curtain in reverse. The CLIMATE HOME wordmark letters rise out of their mask with the reveal, and the columns settle in. If a footer is ever taller than the screen, it drops back to normal flow (checked at 360×640 up to 1512×900: it fits everywhere).
- **Photos.** Nine new baked stills, `../img/mvn-*.jpg`, with a gentle filmic curve, slight warmth and a soft vignette baked in. There is no live filter. Natural colour is kept, and each photo is used once.
- **/book.** The same header and grammar. A small start-up dial lights from ice to flame around his mark, the headline rises line by line, and the line and the back link settle.

## How the signature runs on phones
The same dial, the same stage and the same grille (8 slats instead of 11) run on phones. Everything is scroll-scrubbed or time-based, uses only `transform`, `opacity` and `clip-path`, and is 2D inside the sticky stages. Nothing is gated behind Reduce Motion. All tests ran with `reducedMotion: 'reduce'`.

## Gate (final run)
- scroll-jank.mjs, RUNS=2: 0 layout shifts and 0 stalls over 40ms in every run (desktop Chrome, phone Chrome, WebKit iPhone with Reduce Motion).
  - Earlier runs showed one 130–190ms stall on the first cold run only, as the blended quote first appeared. It was a GPU stall, not a long task, and turning the blend off removed it. **Fix (the effect is kept):** an invisible 6px difference-blend layer is drawn once while the first screen loads, then removed at 2.5s. After the fix, 4 cold invocations were clean.
- idle-survey: 0 draws/s at every stop. One stop read 1, which is noise.
- Fast forward and back, 3 times: 0 mismatches against the slow-scroll state at 24 stops (film, letterbox, cover, stage, warm panel, slats, footer letters, nav tone), in Chrome and WebKit. 0 entrances left unlanded. On 4 fresh Chrome loads, entrances started (`getAnimations` running) and landed.
- Words visible on home: 438 desktop, 426 phone.
- Console errors: 0. Broken images: 0. scrollWidth equals width at 393 (also 375 and 360) and at 1512. The menu opens and closes. The first screen has one Call, one Book and the rating. The /book link works, Call is on it, and Back returns home.

## Could not reach
- The iOS Simulator needs an attended session, so it was not run. A real-phone check from Bobby is still needed before calling mobile done.
- The film frames are still provisional (ghosting around frames 16–30 until the Omni film arrives).
- The Thermostats tab has no photo, so the previous photo stays (same as before).
- The service-area map is still the framed placeholder the brief asks for.
- Photo permission is still to be confirmed.
