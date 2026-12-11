# AeroCore (demo D) premium pass, 2026-12-10

## Signature HVAC motion: cold air rising to warm (the page is a thermostat)
- One fixed band (`.thermo__band`, 500% of the viewport tall, sky #6f8fd0 → mist → neutral → cream → sand #e3c59c) sits behind the whole page. Its `transform: translateY` is a Web Animation on a document `ScrollTimeline`. The keyframe offsets are measured once from the real section positions: sky over the hero, cool mist for the mission, neutral for the services, sand for the area and FAQ. Each screen always shows a cooler top and a warmer bottom, so warmth rises from below as you read. The `background` itself is never animated.
- The light sections (mission, services, area, FAQ) are now transparent and sit on the band. The film, the dark stats slab and the black footer cover it. The footer wordmark is set in the band's end colour (sand).
- Phones get the same band and timeline. The fallback (no ScrollTimeline) uses the same animations, paused and seeked from one rAF. I tested it with ScrollTimeline removed: 0 errors.
- The depth sandwich now has real depth. Line 1 (in front) rises 260px. The furnace rises less and grows 3.5% toward you, with its travel capped so its cut base never shows. Row 2 (behind) moves least. All of it is scroll-driven, and phones keep the cut-out rising through row 2. The furnace's drop shadow is baked into `../img/aerocore-furnace-shadow.png` (34 KB, a PNG because it needs alpha). It replaces the live `filter: drop-shadow` on that big layer.

## Section by section
- **Motion grammar:** entrances use `cubic-bezier(.16,1,.3,1)` over 1.0–1.4s. Every scroll-linked move uses `cubic-bezier(.65,0,.35,1)`. Staggers are 70–90ms. Every headline rises line by line from a mask: the hero on load, everything else scrubbed and reversible.
- **Hero:** a sticky stage (it was fixed layers). On load the furnace settles up from 5% and 1.04, the four words rise from masks, then the eyebrow and rating fade in. The rating counts 0.0 → 5.0 (ledger figure). The hero exit is scrubbed: the layers fade in depth order as mission lines rise from below.
- **Mission:** the eyebrow was cut. The statement got larger and lighter (250 weight, −0.025em). Its lines and the button are scrubbed.
- **Film:** the 16:9 box grows to full screen as before (sticky slot, 1:1 on iPhone), adding a vignette overlay. Letterbox bars close in as the chapters begin. A reel caption "From the burner up" and a timecode derived from the frame sit in the bottom bar. Chapter titles rise from masks: the outgoing chapter goes up, the incoming one comes from below. The four tabs became hairline progress bars that fill with the film. Duplicate "01 / 04" panel numbers were cut.
- **Film → services (scrubbed):** the letterbox opens. Then the film is a chapter that steps back: it scales down toward the header, always just ahead of the services rising beneath it, gets rounded corners and fades. The bento cards lift in with a stagger (translate, scale .965 → 1), and the price photo settles from 1.14 to 1.02.
- **Services:** they hold fully in view for 32vh (sticky). Then the dark stats slab rises over them while they scale to .92 and dim (scrubbed): AeroCore's "dark band arriving by scale-down". A service photo change now wipes up from the bottom (clip-path) and settles from 1.08. The text box is locked to its tallest entry, so it no longer shifts the layout. The heading is one line on desktop. The "Prefer to text?" pill was cut, and "What it costs" is now the text action (`sms:`).
- **Stats:** figures count up when they arrive (7, 6, 7am, 3). Their rules fill blue to sand. Two reviews are word for word (Nora, Jaime) with opening quotes hung optically. The summary sentence was cut.
- **Area and FAQ:** the map frame uncovers from the top, FAQ hairlines draw in, and rows rise in. Answers were trimmed (truth unchanged).
- **Footer:** the wordmark rises letter by letter as you reach the bottom (scrubbed). The footer hours (the FAQ has them), the duplicate town and one nav link were cut.
- **Header and buttons:** state changes ride the same ease. Nav links draw an underline. Call gets a flame glow on hover, and Book turns white (the reference's own hover). The mission button's icon tile nudges, and focus rings are ice blue.
- **/book:** same sky, masked "Book a visit." rise and matching hovers. Call and Back both work.

## Gate (2026-12-10, port 4704)
- **scroll-jank.mjs** (RUNS=2, final): 0 layout shifts and 0 stalls over 40ms in every desktop Chrome, phone Chrome and WebKit iPhone (Reduce Motion) run.
  - In earlier runs, one 107–151ms gap appeared once on a cold first browser launch, inside the film. It did not reproduce in 5 fresh launches with long-animation-frame tracing (no main-thread frame over 45ms).
- **idle-survey.mjs:** 0–1 draws/s at every rest position (12 positions).
- **Fast round trips** (down and back twice, then the same spots): 0.00–0.40% pixel difference in both Chrome and WebKit with Reduce Motion. The film frame index rises 0 → 90 and falls back. Hero entrances read `finished` via `getAnimations()`.
- **Words** (visible text, menu excluded): 444 desktop, 432 phone (was about 620).
- **Phone services section:** 980px (was 1,177).
- **Console errors:** 0. **Broken images:** 0. **scrollWidth:** 393 at 393px and 820 at 820px.
- **Screenshots:** `premium-desktop-*.jpg` (1512x900, Chrome) and `premium-phone-*.jpg` (393x852, WebKit, Reduce Motion). They cover hero, 25/50/75%, footer, the thermostat at 4 points, and start, middle and end of each scrubbed handoff (hero exit, grow, recede, stats arrival, wordmark).

## Not reached or open
- Not checked in the real iOS Simulator or on a real phone yet. The WebKit (Safari 27 engine) runs use ScrollTimeline, and the fallback is tested in Chrome.
- The reference hides the header on scroll-up. I kept it visible, because Call and Book must stay on screen.
- The film frames are still provisional. The vignette and grade are overlays (opacity only), not baked in, because the frames will be replaced.
- The Geist webfont still loads from Google Fonts. One test load waited more than 30s on it, so self-hosting it would make loads more reliable.
