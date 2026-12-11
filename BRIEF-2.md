# Climate Home Solutions: round 2 demos, three new references, each with its own scroll film (2026-12-10)

Bobby's answer to round 1 (Nouva, Sola): "Add a cinematic video please, give three variations with three new websites. Use Google Omni flow for videos and do this again. Notice all the websites I approved, edited; and the things I didn't want added in from past hvac website generations. Study them carefully and then build three new creations."

Read first, fully: `../research/owner-taste-digest.md` (what he approved, edited and refused across every past HVAC site). Its section 4 "Never do" and section 6 rules are hard rules for this build.

Three demos, one per reference, each opening on its own **interactive scroll film** (scroll is the playhead, canvas frame sequence, never `<video>`):

| Folder | Reference | Film |
|---|---|---|
| `cortex/` | **x-041 Braix / Scrolltide Cortex** (`~/reference-library-2026-10-13/refs/x-041`; source post https://x.com/himanshubuildss/status/2098731996570849432, template https://scrolltide.co/templates/cortex): one full-bleed subject that changes frame by frame with scroll behind fixed glass UI while content dissolves, rises and drifts over it | **Frost mark**: a cold night window pane; as you scroll, real frost grows into his snowflake-over-rooftops mark, then his flame glows warm beneath it and the frost at the bottom melts. Locked camera. Frames: `../img/film-frost-d/` and `-m/` |
| `mvn/` | **MVN Studio** (`refs/framer21-mvn-studio`; live https://mvnstudio.framer.website/): preloader curtain, black hero with a full-bleed video, then a light-grey page whose centrepiece is the 2800px pinned sequence (two images slide in from the edges while the headline grows from 0 to 1) | **Down to the boiler**: the hero film descends basement stairs into a stone basement and arrives at his real combi-boiler install, warm light on the copper. Frames: `../img/film-boiler-d/` and `-m/`. Use MVN's pinned sequence as the brand moment: the ice half of his logo (`../img/mark-roof-snowflake.png`) slides in from the left and the flame (`../img/mark-flame.png`) from the right while the headline grows between them |
| `shinta/` | **Shinta** (`refs/framer33-shinta`; live https://shinta.framer.media/): warm paper, fanned 9:16 video-card hero, pinned "pain" stage that flips near-black while concern cards drift past, folder-tab service cards that stack | **Summer, cooled**: a hot golden-hour side yard, the camera moves along the wall to his real two A/C condensers. The hero's front 9:16 card plays the film's phone window (`-m/` frames) on every width, scrubbed by scroll; the cards behind it hold two still frames of the same film. Frames: `../img/film-summer-d/` and `-m/` |

## Film frames (provisional now, real Omni clips after Bobby's yes)
- Each folder holds numbered frames `f000.jpg ... f095.jpg` (96 frames): `-d/` 1280x720 for landscape screens, `-m/` 720x1280 (a 9:16 window that follows the subject, cut from the same film) for portrait screens. **Right now they are provisional frames made from the Flow keyframes (cross-dissolves with a slow camera move)**; the real Omni film will be dropped in later with the same names and count, so build the runtime against this contract and do not hard-code anything about the content.
- Runtime: start from `~/.claude/skills/cinematic-company-websites/assets/scroll-film/film-block.js`, `film.css`, `film-hero.mjs` and follow `~/.claude/skills/cinematic-company-websites/references/scroll-film-mobile-4k.md` section 5 (pick the set by shape `innerHeight > innerWidth`, coarse-to-fine loading with `img.decode()`, draw in rAF only when the frame changes, dpr <= 3 and <= 2560px backing store, runway from the pinned stage's own height in svh, 2D transforms only, nothing hidden until the script adds `.live`, film runs with Reduce Motion ON, snap to nearest frame for camera-move films (boiler, summer), blend neighbours only for the locked-camera frost film). Skip the HD layer (no `-dh`/`-mh` sets yet). Add the `?probe` readout.
- Text over the film is staged in scroll ranges (words rising out of masks), in the reference's own type; the first frame is text-free apart from the header; no panel or band behind text; legibility by placement and a feathered grade.
- The film must be reversible (scroll up plays it backwards) and must never autoplay.

## Hard rules (from the digest and CLAUDE.md; all of them apply)
- Recreate the reference: read its `dossier.md` fully and start from `rebuild/index.html` (measured values, fonts, easings, structure). Do not restyle it. Three different kinds of site, not three palettes of one; none may look like Nouva or Sola (round 1) or a previous company.
- Truth only: use ONLY the copy and facts below. No licence number, prices, financing, 24/7, emergency claims, years in business, team size, "free", dealer claims, invented stats or response times.
- First screen: trade and town eyebrow, the rating line ONCE, headline, and the only Call + Book pair (in the frosted header). Nothing rotates. No second Call/Book pair in view.
- Frosted see-through header on every width (blur ~10px, hairline), text adapting over light and dark sections; phone header = mark, Call, Book, menu (menu opens and closes).
- Call = `tel:+14752284977` label "Call (475) 228-4977" (phone: "Call"). Book = `book/` "Book online"; add `book/index.html` placeholder ("Online booking comes with the full site. For now, call or text (475) 228-4977.").
- Services: compact, ONE format the reference owns (index, tabs, folder deck), one picture doing one job, <= ~1,100px on a 393px phone. Neighbouring sections never share a format; at most one card section; pills only on real buttons; no blobs, wavy lines or decorative strokes; no sideways-drifting text; no carousel controls.
- Each photo once on the page; natural colour (no black-and-white, no cold cast on warm wood/copper); text on photos gets the lightest frost that reads; large flat colour cards get a soft photo under their tint.
- Home is compact: about 350-450 words of body copy. Each fact once per page (rating once).
- Page ends: service area (text + an empty framed area labelled "Service-area map goes here"), 4-question FAQ, footer.
- Phones match desktop: same sections and same motion, no sideways scroll at 393px, native sticky for pins, 2D transforms inside sticky stages, all motion runs with Reduce Motion ON. No infinite animation on hidden/fixed layers; entrance delays <= 0.5s, fades <= 1s; text inputs >= 16px. Never Fraunces. Remove all template text (Braix, MVN, Shinta, agency/SaaS words, fake logos, pricing).
- Colours from the logo: navy `#000b42`; ice cyan `#2fd2cf` / `#8af4ec`; ice blue `#4f74e8` for small marks; flame orange `#f7701f` as the single accent (Call button + at most two small places). Keep the reference's own neutrals.

## Photos (in `../img/`; same table as round 1)
Real job photos (equipment only, no people, vans or crew; demo use, permission to confirm): `gas-boiler-basement.jpg`, `bryant-condenser-deck.jpg`, `furnace-ductwork.jpg`, `heat-pump-fenced.jpg`, `mini-split-indoor.jpg`, `mini-split-outdoor.jpg`, `navien-and-furnace.jpg`, `furnace-plenum.jpg`, `furnace-silver-duct.jpg`, `furnace-white-basement.jpg`, `before-after-pipes.jpg`, `combi-boiler-wall.jpg`, `condensers-two.jpg`. Do NOT use the combi boiler or the two condensers in the boiler and summer demos respectively (they are already the film's subject). Logos: `logo-white-text.png`, `logo-navy-text.png`, `mark-roof-snowflake.png`, `mark-flame.png`. Services pairing as in round 1: A/C [bryant-condenser-deck], Boilers [gas-boiler-basement], Furnaces [furnace-ductwork], Heat pumps [heat-pump-fenced], Mini splits [mini-split-indoor], Thermostats [no photo], Repairs and maintenance [before-after-pipes].

## Copy (use these words; trim only if the layout demands shorter)

**Small line above the headline (eyebrow):** Heating & cooling · New Britain, Connecticut

**Headline:** Warm all winter. Cool all summer.

**Sub-line:** Boilers, furnaces, heat pumps, mini splits and central air, installed, repaired and looked after by Aneudy Tavarez and his New Britain team.

**Rating line (plain text near the hero, not a pill; star glyphs allowed):** 5.0 on Google from 7 reviews

**Statement (for a word-by-word reveal or big statement moment if the reference has one):** "Aneudy Tavarez answered his phone on a Saturday and came the next day on a Sunday morning." — Paula Pressman, Google review

**Services (7, one line each; photo to pair in brackets):**
1. Air conditioning. New central air, replacements and repairs, so the house stays cool when it's in the 90s. [bryant-condenser-deck]
2. Boilers. Gas and combi boilers replaced, repaired and leak-fixed, in houses and multi-family buildings. [gas-boiler-basement]
3. Furnaces. Gas and oil furnaces installed or brought back to life, with new ductwork where it's needed. [furnace-ductwork]
4. Heat pumps. Efficient heating and cooling from one outdoor unit, sized and set up for your home. [heat-pump-fenced]
5. Ductless mini splits. Quiet comfort for rooms the main system doesn't reach, with no ductwork. [mini-split-indoor]
6. Thermostats. New thermostats fitted and set up with your system so it runs when you need it. [no photo; text only]
7. Repairs and maintenance. Cleaning, tune-ups and fixes that keep the system you have running well. [before-after-pipes]

**Proof figures (4; the rating is NOT repeated here, it appears once, in the first screen):** 7 services, from boilers to mini splits · 6 days a week, Monday to Saturday · 7am, start of every working day (until 2pm on Saturdays) · 3 fuels: gas, oil and electric systems

**How it works (4 steps):**
1. Call, text or book. Just your name, town and what's going on.
2. We take a look. The real problem found, and your options explained in plain words.
3. You get a quote. A clear price for your job before any work starts.
4. Done properly. Installed or fixed, cleaned up, and tips to keep it running well.

**Reviews (word for word; use three, more only if the layout needs them; all 5 stars, Google, dated as shown):**
- "Aneudy is the best! I called him to get a quote on installing a new HVAC unit. He came that day and had a quote to me within 24 business hours. His pricing was better than the other quotes I got and priced a better unit." — Nora Peck, Google, 6 months ago
- "My old boiler stopped working suddenly, so I called Aneudy. He came the same day to assess the situation but I had to get a new one. The next day, he replaced it. He worked fast and efficiently." — Jaime Garay, Google, a year ago
- "Aneudy did a good job installing Bryant unit (furnace, condenser, thermostat, etc) and it looks really good. Very happy with the work so far. He also promised to stand behind his work." — I M, Google, a year ago
- "I recently had a new heating system installed and maintenance done on my machines. Aneudy provided an excellent, professional and efficient service. Highly recommend!" — Yabreisy Martinez, Google, a year ago
- "Had AC unit installed for a very reasonable price. Will refer to family and friends." — Rosa Hernadez, Google, a year ago
- "Excellent and very professional work, they are very detail-oriented in everything they do, they solved all the problems I had, thank you very much!" — Oscar Quispe, Google, a year ago (translated from Spanish)

**About (short, about what the customer gets):** Climate Home Solutions is a local heating and cooling company in New Britain, founded by Aneudy Tavarez. You deal with the person who runs the company: he answers your call, explains what he finds and stands behind the work. [navien-and-furnace]

**Price answers (no figures):** heading "What it costs", line "Every home is different, so every job gets its own quote. Call, text or book and you'll have a price before any work starts."

**Service area:** heading "Where we work", line "Based in New Britain and working in homes around central Connecticut." Line: "Not sure we cover your town? Call or text (475) 228-4977." Then the empty framed map area labelled "Service-area map goes here".

**FAQ (4):**
1. What do you work on? — Boilers (gas and combi), furnaces (gas and oil), heat pumps, ductless mini splits, central air conditioning and thermostats, from new installs to repairs and tune-ups.
2. When are you open? — Monday to Friday 7am to 6pm, and Saturday 7am to 2pm.
3. How do I get a quote? — Call or text (475) 228-4977, or book online. Tell us what's going on and we'll arrange a visit.
4. Do you replace whole systems? — Yes. New furnaces, boilers, heat pumps and central air, including new ductwork where it's needed.

**Footer:** Climate Home Solutions LLC · New Britain, Connecticut · (475) 228-4977, call or text · climatehomesolutions@gmail.com · Monday to Friday 7am–6pm, Saturday 7am–2pm · Instagram (https://www.instagram.com/climatehomesolutions/). Links: Services, Reviews, How it works, Contact, Book online.


## Deliverables (in your demo folder `mockups/<folder>/`)
1. `index.html` self-contained (inline CSS/JS, images and frames from `../img/`), plus `book/index.html`.
2. Screenshots after the intro settles: `fold-desktop.jpg` (1440x900), `fold-phone.jpg` (393x852, DPR 2, mobile UA), and film strips `film-desktop.jpg` / `film-phone.jpg` (4 shots each at film progress 0, 33%, 66%, 100%, side by side). Full-page `shot-desktop.jpg` and `shot-phone.jpg` after scrolling slowly to the bottom and back.
   Playwright: `import pw from '/Users/bobby/seolution-app/node_modules/playwright-core/index.js'` for Chrome (`chromium.launch({channel:'chrome'})`), and `/Users/bobby/starwell-si-site/qa/node_modules/playwright/index.mjs` for WebKit. Serve `mockups/` over http on a free port (check with `lsof -iTCP:<port> -sTCP:LISTEN` first; ports 4397, 4398, 4421, 8791, 8817 are taken) and stop it when done.
3. Checks, reported in your final message, desktop 1440 Chrome and phone 393 WebKit with `reducedMotion: 'reduce'`: document height; services height on phone; scrollWidth == width; console errors 0; broken images 0; one Call and one Book visible in the first screen; film frame index rises 0 -> 95 when scrolling down and falls when scrolling back up (read from the `?probe` readout or `filmEl._probe`); no content left invisible after a slow scroll.
4. `NOTES.md`, 10 lines max: what you kept from the reference, what changed and why.

Read your own screenshots and fix what a careful owner would notice before finishing (overlaps, contrast, gaps, crops, a lone word on a heading's last line, anything cut off on the phone, a film that doesn't fill its stage). Do not stop at the first render. Do not touch other folders (`img/` is read-only for you), do not publish, commit or generate anything paid.
