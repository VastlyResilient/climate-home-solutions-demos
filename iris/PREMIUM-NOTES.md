# Iris (demo F, Bakery Facilities motion-310): premium pass, 2026-12-10

## The signature HVAC motion: "One morning warming up"
- **The films are the start of the heating cycle.** 6:00 the thermostat wakes, 6:01 the burners light, 6:30 the frost lets go. Each next film opens through the reference's spotlight ellipse (scrubbed, cubic in-out). Inside the ellipse the new film now settles from 1.12 to 1, and the film it covers falls into shade (a dim layer, up to 55%). The captions became a time stamp between two hairlines that rises, then a script line that **writes on with a clip-path wipe**. Both are scrubbed, so they reverse when you scroll up.
- **The page carries the morning on.** Every light section is one stretch of the same morning. Services start at dawn blue-white (#e4eaf3), and the page warms section by section through neutral to warm daylight, reaching #fdf6eb at the footer. These are static gradients, so they cost nothing at runtime and reverse when you scroll back up.
- **The clock.** A small time stamp in the header's left corner ("New Britain, CT — 6:42 AM") appears as the morning rises over the last film. It runs from 6:30 to 7:00 at the bottom of the page, where the footer gives the 7am start. Each new minute rolls up out of a mask, and rolls down when you scroll up. It is clearly a story clock, not a claim: it reads 6:30–7:00 whatever the real time is.
- **Phones:** everything above runs the same way on phones. The clock sits beside the menu button and drops "am" for width. Nothing is gated by Reduce Motion: all tests ran with it on.

## Motion grammar (one, used everywhere)
- Entrances use `cubic-bezier(.16,1,.3,1)` over 0.9–1.4s, with WAAPI from a hidden state, a timer that finishes any dropped animation, and a hand-back to CSS.
- Scrubbed moves use the reference's cubic in-out.
- Staggers are 20–30ms per character (the reference's SplitText) and 70–140ms per item.
- There is no generic fade-up. Headlines rise character by character out of word masks. Paragraphs and quotes rise line by line out of masks. Script accents ("About us", "What it costs", the captions, "Book online") write on with a clip wipe. Hairlines draw (figures, review dividers, FAQ rules). The true numbers count up: the 5.0 rating, the 7 reviews, and the 7 / 6 / 7am / 3 figures.

## Section by section
- **Header:** state changes (condense, tone) on the same curve, 0.6s; link underlines draw in; dropdowns fade and drop instead of snapping. Call and Book get a gold fill sweep on hover, and every focus state is a gold hairline. The menu opens with a fade and rising rows. Below 1100px tablets now get the phone header: the old one overflowed at 820–1024px.
- **Hero:** on load the first film settles from 1.06 to 1 over 2.4s while the headline rises out of its masks and the rating counts up. The grade gained a soft baked-style vignette, a static gradient with no filter.
- **Handoff 1 (scrubbed):** the stage stays pinned one more screen while Services rises over it like a curtain, and the film steps back (scale 1 → 0.9) into the dark.
- **Services (dawn):** the reference's blur-in masonry, done cheaply and as a sequence. Each tile rises by 120px. Its photo comes into focus from a baked blurred still (`../img/iris-blur-*.jpg`, opacity only, no live filter) while it settles from 1.1 to 1, then its name and line follow. The Thermostats dial turns up as it arrives. The lede was cut.
- **About:** the script title writes on; the scrubbed word reveal (the reference's) is kept; the figure rules draw and the numbers count up; the button gets a fill sweep and an arrow nudge.
- **Handoff 2 (scrubbed, pinned): the heat comes on.** How it works is pinned. Its photo band (a new baked grade and vignette, `../img/iris-how.jpg`) opens through the same spotlight ellipse from a small centred light to full bleed, settling from 1.15 to 1. Then the title rises and the four black cards come up one by one.
- **Handoff 3 (scrubbed):** Reviews rise over the pinned band like a curtain, and the band steps back (scale 0.92) into shade.
- **Reviews:** hanging opening quotes. Each quote rises line by line, column after column, and the dividers draw down. The per-review stars were cut (one accessory per screen). Nora Peck's review was swapped for Yabreisy Martinez's to make the word count.
- **What it costs / Where we work / Questions:** the script line writes on, the paragraphs rise line by line, and the map frame opens from the left like light across a wall. The FAQ rules draw in and the questions rise. Answers ease in when opened (opacity and transform only).
- **Handoff 4 (native scroll):** the footer is revealed underneath as the page lifts away (a sticky curtain with a soft shadow on the lifting edge), in full daylight. It falls back to normal flow if the footer is taller than the screen. The side pills step aside when the footer comes up, so they no longer cover its Instagram link.
- **/book:** the same daylight, the script line writes on, the sentence rises line by line, and fills sweep on hover.

## Copy
- The home page is now **438 visible words on desktop and 406 on phones** (it was 540).
- Cuts: the services lede; shorter service lines and step lines; shorter figure labels; the Company footer column (the bar carries the company name and town); the redundant "Contact" footer link; the duplicate hidden "Thermostats" heading.
- Every fact still comes from the brief and the ledger, and the rating appears once.

## Gate (2026-12-10, http://127.0.0.1:4706/iris/)
- scroll-jank.mjs (RUNS=2): **0 layout shifts and 0 stalls over 40ms** in all 6 runs (desktop Chrome, phone Chrome, WebKit iPhone with Reduce Motion). Earlier runs found two hairline shifts (CLS 0.0002), both from a Google Fonts face arriving late. They were fixed by preloading the faces, holding captions until their script face is ready, and making the counters inline-block from the start.
- Idle survey: 0 draws/s at every stop once entrances finish. With the survey's own 1.8s rest, the services stop reads 51 and reviews 15: their entrance sequences, 2.4s and 2s long, are still playing.
- Words: 438 on desktop, 406 on phones. 0 console errors, 0 failed requests, 0 broken images, no overflow at 393px. 0 elements left part-revealed after a fast down-and-up scroll and a slow pass.
- Five fresh Chrome loads: the hero entrance started (41–42 animations) and landed every time. After scrolling back up, the irises, both curtains, the spotlight and the clock all return to their start.
- /book works from the header in Chrome and on a WebKit phone: tel and sms links correct, nothing left hidden.
The scripts used were scroll-jank.mjs (RUNS=2), idle-survey.mjs, a screenshot and state walk in Chrome 1512x900 and in WebKit 393x852 (both with Reduce Motion on), five fresh Chrome loads, a fast down-then-up reversal check, and a check of /book on WebKit phone.

## Not reached
- iOS Simulator and real-phone feel: not run in this pass, because six builders were working at once. That needs to happen before calling mobile done.
- On one WebKit run, the How-it-works cards' entrance made frames of 41–47ms, under the 50ms gate.
- The films are still the provisional frames.
- The side pills still repeat the header's Call and Book after the hero, an open question from the first build.
