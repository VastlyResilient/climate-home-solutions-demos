# Climate Home Solutions: reference-pick demo brief (2026-12-10)

Two home-page demos are being built, one per library reference, so Bobby can choose a look with this company already inside it. Each is ONE self-contained page (`index.html`, inline CSS and JS) that recreates its reference's layout, type, spacing and motion as closely as possible, then swaps in this company's content, photos and colours. Both use the SAME words and photos below, so only the design differs.

- `nouva/` = **Nouva** (`~/reference-library-2026-10-13/refs/framer21-nouva`, live https://nouva-template.framer.website/)
- `sola/` = **Sola** (`~/reference-library-2026-10-13/refs/framer33-sola`, live https://sola.framer.media/)

Climate Home Solutions LLC is an **HVAC** contractor (heating and cooling) based in New Britain, Connecticut, run by its founder, Aneudy Tavarez. Its logo is "fire and ice": a cyan-to-blue snowflake over navy rooftops on top, orange flames underneath.

## Hard rules

- Recreate the reference: read its `dossier.md` fully and start from `rebuild/index.html` (reuse its measured values, easings, structure and fonts). Open the live site to check motion. Do not invent a generic layout and do not restyle the reference.
- Truth only: use ONLY the copy and facts in this file. No licence number, no prices or price ranges, no financing, no "24/7" or emergency claims, no years in business, no team size, no "free" quotes, no dealer or brand-partner claims (brands may appear only inside a photo caption describing that photo), no invented reviews, stats or response times.
- Never the Fraunces font. Fonts may be hot-linked (Google Fonts) for this demo; use the reference's own fonts.
- No text panel, band or box over the hero photo. Legibility comes from crop, placement or a soft feathered grade.
- Header: frosted, see-through bar on desktop AND phone (backdrop blur about 10px, hairline under it), fixed at the top, containing the logo, 4 links (Services, Reviews, How it works, Contact) and the ONLY Call and Book buttons in the first screen. Phone header: logo, Call, Book and a menu button (the menu must open and close). If the reference header differs, keep its layout and apply this material.
- Call = `tel:+14752284977`, label "Call (475) 228-4977" (phone: "Call"). Book = `book/`, label "Book online". One pair in the first screen; do not repeat them inside the hero.
- First screen must show: the trade and town (eyebrow below), the rating line, the Call and Book pair (in the header is fine) and a real company photo.
- Neighbouring sections use different formats. Services are compact (rows, list, tabs, or a pinned list with ONE photo showing at a time), never a stack of big photo cards. On a 393px phone the services section is at most about 1,100px tall. The reference's own signature move may carry a different section (see the per-reference notes).
- Each photo is used once on the page. Natural colour only (no black-and-white, no heavy blur, no cold grade that turns the warm wood and copper blue).
- No pills or chips around facts. No blob shapes or wavy lines. No auto-rotating hero. Nothing that auto-advances.
- Page ends: service-area section (text plus a clearly empty framed area labelled "Service-area map goes here"), then a 4-question FAQ, then the footer.
- Phones match desktop: same sections, same motion, no sideways scroll at 393px. Native `position: sticky` for pinned pieces; 2D transforms only inside sticky stages. All motion also runs with Reduce Motion on (do not switch animations off for prefers-reduced-motion).
- No infinite CSS animations on fixed or hidden layers. Entrance delays 0.5s or less, fades 1s or less (a reference's own hero intro may keep its timing up to 2s). A WebGL shader must pause when off screen.
- Text inputs at least 16px on phones.
- Colours (from the logo): navy `#000b42`; ice cyan `#2fd2cf` (light tint `#8af4ec`) and ice blue `#4f74e8` for small marks (labels, the star row, link underlines, icons); flame orange `#f7701f` is the single accent, used on the Call button and at most one or two other small places. Keep the reference's own neutrals (Nouva near-black `#080c12` and its navy cards; Sola cream `#FFFEFA` / `#F7F6F0` and ink `#262626`).
- Delete all leftover template text (Nouva, Sola, "Get template", pricing tiers, SaaS words, logo walls of fake customers).

## Photos (in `../img/`, reference them as `../img/<file>`)

All are real photos of this company's jobs (phone camera, mostly portrait, equipment only: there are NO photos of people, vans or the crew). Demo only; permission to be confirmed with the owner.

| File | Size | What it shows | Suggested role |
|---|---|---|---|
| `hero-condensers-wide.jpg` | 1290×799 | Two new A/C condensers on pads beside a stucco and shingle house, trees behind, summer light | Nouva hero (landscape) |
| `condensers-two.jpg` | 1290×1515 | Same scene, full portrait frame | phone hero crop of the same photo only |
| `combi-boiler-wide.jpg` | 1200×792 | White wall-hung combi boiler on a plywood board, neat copper piping, stone basement wall | Sola hero/product role (landscape) |
| `combi-boiler-wall.jpg` | 1200×1322 | Same boiler, full frame | phone crop of the same photo only |
| `gas-boiler-basement.jpg` | 1290×1549 | Grey gas boiler with copper and black-iron piping, expansion tank, water heater beside it, concrete basement | Boilers |
| `bryant-condenser-deck.jpg` | 750×1000 | Bryant condenser on a pad beside a white porch railing and grey siding | Air conditioning |
| `furnace-ductwork.jpg` | 750×1000 | New Bryant gas furnace with new galvanised supply plenum and flue, brick basement wall | Furnaces |
| `heat-pump-fenced.jpg` | 1290×1565 | Two-fan outdoor heat pump unit inside a chain-link enclosure on fresh mulch, white siding | Heat pumps |
| `mini-split-indoor.jpg` | 750×1000 | Ductless wall unit high on a sage-green wall, white door frame | Ductless mini splits |
| `mini-split-outdoor.jpg` | 562×1000 | Mini-split outdoor unit on a wall bracket by a glass door, tiled patio | spare |
| `navien-and-furnace.jpg` | 750×1000 | Wall-hung Navien boiler and a new furnace with insulated ductwork in a basement | spare / about |
| `furnace-plenum.jpg` | 750×1000 | Furnace and wrapped duct trunk in a basement | spare |
| `furnace-silver-duct.jpg` | 1600×1600 | Furnace with silver-insulated duct trunk overhead, wood framing | spare |
| `furnace-white-basement.jpg` | 750×1000 | Furnace in a whitewashed stone basement, overhead foil ducts | spare |
| `before-after-pipes.jpg` | 1000×872 | Before/after of corroded boiler piping replaced with clean new fittings (labelled "Before" / "After") | Repairs |
| `logo-white-text.png` | 900×501 | Full stacked logo, white lettering (for dark backgrounds) | footer / dark |
| `logo-navy-text.png` | 900×501 | Full stacked logo, navy lettering (for light backgrounds) | footer / light |
| `mark-roof-snowflake.png` | 528×168 | The snowflake-over-rooftops mark alone (transparent, coloured) | header mark: pair it with the name "Climate Home Solutions" set as HTML text in the reference's logo type |
| `mark-flame.png` | 442×132 | The orange flame mark alone | optional small accent |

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

**Proof figures (4):** 5.0 Google rating · 7 five-star Google reviews · Open 6 days, from 7am · Gas, oil and electric systems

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

## Per-reference notes

**Nouva** (`nouva/`): dark `#080c12` page, Onest 400, two-tone H2s (white clause + `#99a0b0` clause), hairline navy cards, grain, word-by-word blur reveal on the H1, springy fade-ups, and the signature pinned stack of three split cards (each card N scales to 0.9 as N+1 slides over). Hero: `hero-condensers-wide.jpg` full-bleed with the reference's radial mask and parallax (phone: the portrait `condensers-two.jpg`). The dusk-blue mood suits a cool grade, but keep the photo's natural greens and stucco; no heavy blue cast. Use the three-card pinned stack for three chapters, Heating (boilers/furnaces), Cooling (A/C, heat pumps) and Comfort in every room (mini splits, thermostats), each with ONE photo and 2–3 lines, and show the full 7-service list compactly elsewhere (rows or the reference's 2×3 icon mini-cards bento). Benefits stat cards (with count-up) carry the 4 proof figures. Comparison section can become "Why people call Aneudy" vs "the usual wait" ONLY using review facts (answered on a Saturday, came the same day, quote within 24 business hours as one customer's experience), or drop it. Testimonials grid with the bottom fade. Drop pricing tiers. CTA banner card uses a photo not used elsewhere.

**Sola** (`sola/`): cream paper, Hedvig Letters Serif headlines, Inter UI, Roboto Mono eyebrows, faint 1px grid rails with corner dots, the per-letter "flash" reveal on the statement (flash in flame orange instead of mint), and the two Liquid Gradient WebGL panels (hero and closing CTA/footer). Recolour the shader from blue/pink/navy to fire and ice: ice blue `#4f74e8`, flame orange `#f7701f`, navy `#000b42` base (keep its grain, speed and mask). Because the logo is literally ice over fire, this is the brand moment; keep it subtle like the reference. Hero text sits on the shader (that is the reference's background, not a panel); bring a real photo into the first screen by letting `combi-boiler-wide.jpg` rise and tilt up from the bottom of the hero panel using Sola's own closing-dashboard tilt (rotateX 12° → 0, scale .9 → 1, masked bottom), partly visible on load at 1440×900 and 393×852. The closer keeps the shader with the frosted black-glass footer card; put a different photo in its dashboard role. Features accordion (left list / right image) is a natural fit for the 7 services with ONE photo showing at a time. Stats with the mint bar (now cyan) carry the 4 proof figures. Testimonials dark card with the two vertical marquee columns: marquees are allowed only while on screen (pause off screen). Drop pricing, integrations orbit, changelog and blog unless re-used honestly; do not invent content to fill them.

## Deliverables (in your demo folder `mockups/<reference>/`)

1. `index.html`: self-contained (inline CSS/JS; images from `../img/`), plus `book/index.html`: a short page in the same look that says "Online booking comes with the full site. For now, call or text (475) 228-4977." with Call and a back link.
2. Screenshots: `shot-desktop.jpg` (full page, 1440×900 viewport), `shot-phone.jpg` (full page, 393×852, deviceScaleFactor 2, mobile user agent), `fold-desktop.jpg` and `fold-phone.jpg` (first screen only, after the intro has settled). Before each full-page screenshot, scroll slowly to the bottom and back so reveals have fired; make sure no content is left invisible.
   Playwright: `import pw from '/Users/bobby/seolution-app/node_modules/playwright-core/index.js'; const { chromium, webkit } = pw; const b = await chromium.launch({ channel: 'chrome' });` (a named import fails). Serve the `mockups/` folder over http (e.g. `python3 -m http.server` from `mockups/`) rather than file:// so WebGL and paths behave as published. Also load the page once in `webkit` at 393×852 with `reducedMotion: 'reduce'` and confirm 0 errors and that motion still runs.
3. A check result in your final message: at both sizes report document height, the services section height on phone, `scrollWidth` vs viewport width (must be equal), console errors (0), broken images (0), and the count of Call and Book controls visible in the first screen (one of each).
4. `NOTES.md`: 10 lines at most: what you kept from the reference, what you changed and why.

Look at your own screenshots (Read the JPGs) and fix what looks wrong before finishing: overlapping text, unreadable contrast, empty gaps, stretched photos, anything cut off on the phone, a lone word on a heading's last line. Do not stop at the first render.
