# Orven (demo E): premium pass, 2026-12-10

Reference: Orven, motion-222. The page keeps the reference's Swiss grid, Inter Tight 500 with tight tracking, 120px indents, (parenthetical) labels, white difference type and blur-lift word reveals. The film is still the page. Pre-pass copy: `../backup/pre-premium/orven/`.

## One motion grammar
- **Entrances** use `cubic-bezier(.16,1,.3,1)` (the reference's expo-out) over 0.9–1.3s; photos settle over 1.6–2s.
- **Scrubbed moves** use a cubic in-out curve (the .65,0,.35,1 family).
- **Staggers** are 60–70ms for words and rows and 25ms for characters, capped so no delay goes past 0.5s.
- **Interactions:** buttons fill with a sweep from the left, links draw their underline from the left, and the arrow nudges.
- Nothing pops or bounces. The phone runs every one of these moves.

## Signature HVAC motion: the louver
1. **Opening.** On load, film 1 opens through an angled louver slit. This is a clip-path polygon running from a closed sliver to the full frame over 1.5s while the film settles from 1.1 to 1. The headline then condenses in (blur-lift, starting at 0.35s). Trade, town, rating, headline and Call/Book are all on screen within about 1s (`uiOn` is kept).
2. **Film 1, "Switched on".** Scrubbed by scroll, as before, while the mini split's louver opens in the film.
3. **Dissolve, slower and deeper.** It now runs over 4 stage heights instead of 3. Film 1 melts to a 128px blur first and fades later. Film 2 (copper and frost) condenses out of its own 56px blur and settles from 1.08 to 1. Both blurs are drawn into the canvas, with no CSS filter. Film captions: "(01) Switched on", then "(02) Where the cold comes from".
4. **Spec panels.** They rise in, drift slowly while their words sit on the black, then leave. This gives about 1.1–1.5 screens of reading time on desktop and phone; before, it was 0.2 screens on phones. They move by 2D transform (`translateY`), not `top`.
5. **Curtain handoff (the biggest one).** The black statement chapter rises over the pinned copper film. Its top edge is one wide angled blade with a lit hairline edge, and it swings flat as it reaches the top. The copper film recedes (scale 1 to 0.94) and dims under it.
6. **Every chapter boundary after that is the same blade.** Each section overlaps the one before it by `min(7vw,110px)`. Its clip-path top edge starts tilted at about 13° on every width and pivots flat by the time it is 28% from the top. The hinge alternates sides (right, left, right…) like a louver swinging. A light shadow passes over the chapter being covered. The chapter's headline condenses in once the blade is past 55% open, and resets below 15%. All of this is scroll-scrubbed and reverses exactly.
7. **Thermometer ruler.** A hairline scale runs down the left edge (difference blend), with a minor tick every 9px and a long tick at each chapter (film 1, dissolve, film 2 and every section). A mercury line rises down it, ice cyan to ice blue to flame, as the page goes from cooling to heating. The reference's 6×14 spec tick rides the scale as the marker. On phones it sits in the 16px margin.

**On phones:** the same JS and the same sequence. The blade angle is set by width, so it is the same 13°. Only `clip-path`, `opacity` and 2D `transform` change (no translate3d), and Reduce Motion gates nothing. The WebKit iPhone runs below were all done with Reduce Motion on.

## Section by section
- **Header.** Same three-layer frosted header. The tint now crossfades over 0.9s as tones change, a hairline draws in once you scroll, and the buttons have fill sweeps.
- **Statement (Paula's review).** The curtain described above, and a hanging opening quote mark (masked too).
- **Text in two voices.**
  - Inside the film, words condense out of blur, as the reference does: hero UI, film captions and panels.
  - In the chapters after it, each word rises from behind its own mask once that chapter's blade is past 55% open, like light coming past the blade. This is transform only, so it costs no filter.
- **Services.** Indexed rows. On arrival, each row's hairline draws from the left and the name rises from a mask. The thumbnail uncovers through a small angled blade while settling from 1.08 to 1, then the line fades in, each row 70ms after the one before. Thumbnails went from 4:3 to 3:2 so the rows are tighter. The odd 120px indent on short lines was removed.
- **Proof figures.** The true numbers (7, 6, 7am, 3) rise from a mask and count up, at about 30fps, one shot. The column hairlines draw downward.
- **How it works.** Steps as masked rows with drawn hairlines. "What it costs" sits beside them.
- **About.** A new baked still, `../img/orven-navien.jpg`: his Navien install cropped to remove a hanging coat, with a gentle warm filmic grade and a vignette baked in. It uncovers through a blade from the bottom and settles from 1.1 to 1. It carries a quiet place stamp, "(Basement, New Britain)".
- **Reviews.** Two Google reviews (Jaime Garay, Rosa Hernadez) in wide columns, with hairlines drawing between them. Paula's quote above is the third.
- **Where we work.** The empty map frame draws itself one hairline at a time.
- **FAQ.** Four questions, as masked rows.
- **Footer.** The last screen is a giant "Climate Home Solutions" wordmark that rises character by character from masks once the blade opens.
- **Menu.** It opens through the same blade, top to bottom.
- **`/book`.** The same louver-slit opening on the copper still, a blur-lift title and button sweeps. It is still the placeholder ("Online booking comes with the full site…").

## Words
Visible words on the home page went from about 580 to **434 on desktop and 421 on a 393px phone**. That count is words with letters; with the numbered labels like "(01)" counted too, it is 458. To get there:
- The services lines and FAQ answers were trimmed.
- The hero panels went to 2 spec rows each.
- One label was cut per section.
- The footer hours were removed, because the FAQ already states them (it was a repeated fact).
- Reviews went from 3 cards to 2; the statement is the third.

No new claims were added. The rating appears once (5.0 on Google from 7 reviews, from the ledger).

## Gate (final numbers)
- **scroll-jank.mjs, RUNS=2, final run:** 0 layout shifts and 0 stalls over 40ms in all 6 runs (desktop Chrome, phone Chrome, WebKit iPhone with Reduce Motion on). The panels no longer move by `top`.
  - Earlier runs, while five other builders were running browsers on this machine (load average about 5.3), sometimes showed a one-off stall of 40–350ms on the *first cold run* of a browser. These came at a first-draw moment: the start of the dissolve, the first panel entering, or the curtain's words.
  - A trace put it in GPU raster (`DoEndRasterCHROMIUM`), not script: the page's own per-frame work peaks at about 15ms. It never reproduced under tracing or on warm runs.
  - Mitigations:
    - An idle warm-up after load prepares film 1's blur levels, runs film 2's sharp and blurred draw paths on its hidden canvas, and pre-rasters the transparent panels.
    - Chapter text rises by transform-only masks instead of filter blur.
    - The curtain drops its clip-path once flat.
- **Idle survey (Chrome):** 0 draws/s at rest everywhere once entrances finish. With the script's 1.8s settle, the stops at 11700 and 14400 show the last part of an entrance (5 and 15 draws/s); both read 0 with a 4s settle.
- **Fresh loads:** 10 of 10 cold loads in real Chrome ran the hero entrance and ended with the full first screen shown. The `arm()` helper replays any class-triggered entrance Chrome drops.
- **Fast forward and back** (Chrome desktop and WebKit phone): the films return to frame 0, all 9 blades return to closed, and no text is left hidden or half-revealed. The only remainder was a 0.0001px tail of an entrance still finishing.
- **Words (visible, words with letters):** 432 desktop, 423 phone. Counting the "(01)" style labels too, it is 456 and 447.
- **Other checks:** console errors 0, broken images 0, failed requests 0, no horizontal overflow at 393px (scrollWidth 393).
- **`/book`:** the header Book button opens `/orven/book/`, the title reveals, there are 2 tel links, and Back returns home. Works in desktop Chrome and phone WebKit.
- **Screenshots:** `premium-desktop-*.jpg` (Chrome 1512x900) and `premium-phone-*.jpg` (WebKit 393x852, Reduce Motion on) cover:
  - the intro, hero, film 1 and the dissolve (start, middle, end);
  - both panels;
  - the curtain (start, middle, end) and the services blade (start, middle, end);
  - 25%, 50%, 75%, the footer and `/book`.

## Not reached
- **iOS Simulator** check (real Safari scroll feel, translate/sticky painting) and Bobby's real-phone check. Everything here is Playwright WebKit and Chrome.
- **The first-cold-run GPU stall** in Chrome cannot be fully ruled out from runs on a busy shared machine; it is mitigated, not proven gone.
- **Film frames are still provisional**, so the curtain's lit edge and the dissolve should be looked at again when the real Omni films land.
