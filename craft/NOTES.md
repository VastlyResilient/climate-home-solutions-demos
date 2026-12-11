# Variation L, "His work, up close" (round 5, 2026-12-11)

Served at http://127.0.0.1:4723/craft/ from `mockups/`. Pages: home, `heating/`, `cooling/`, `work/` (gallery), `book/`. Add `?probe` to the home page for a live readout (reel position, films loaded, placeholder or real, draws per second).

Company first, then the customer's need. Everything true comes from `../claim-ledger.md`. Expertise lives only on the service pages. Code for the loved parts was lifted from `dial/` (which itself carries AeroCore's, Shinta's and MVN's code). No other folder was edited. New image files are all `../img/craft-*`.

## Files
- `craft.css` and `craft.js`: shared across all pages. They hold the season engine, the switch, the temperature wash, the header and phone dock, the workshop background, the torch sweep, the folder trays, the footer, and the scroll engine (ScrollTimeline where the browser has it, otherwise seeked from one rAF).
- `index.html` and `home.js`: the home page.
- `inner.css` and `inner.js`: the service, gallery and booking pages.
- `work/captions.json`: every gallery caption, keyed by kind.
- `book/book.js`: the skill's booking logic, plus the site's need ids and Saturday mornings.

## Season engine
- **How the season is chosen.** `?season=heat|cool` wins. Next comes the visitor's choice for this session (`sessionStorage`), then the date (October to April is heat, May to September is cool). A tiny script in `<head>` sets it before first paint, so the wrong season never flashes.
- **The switch.** It is a Heating | Cooling radio group in the header on every page, so it is always on screen. It works by click, tap and keyboard (arrow keys move and select; Tab lands on the checked season).
- **The temperature wash.** A soft field of the new season's light opens from the switch as a circle. The content changes under it, then the light clears. The page does not scroll; the scroll position is held.
- **What swaps on the home page.** The headline order ("Warm all winter." leads in heat season, "Cool all summer." in cool season), the subline, and the Book label ("Book a heating visit" / "Book a cooling visit"). The reel's job order, the pain-stage lines and their colours, the need picker's list and its default open need, the featured review (Jaime Garay in heat season; Paula Pressman's first two sentences in cool season, which lead straight into her Saturday line in the logo lock), the services order, and the workshop tones (copper and warm in heat season, steel and cool in cool season). The header mark warms or frosts with the season.
- **On `heating/` and `cooling/`.** The switch takes you to the other season's page, and the wash carries over.
- **On `work/`.** The season puts its own kinds of job first.
- **On `book/`.** The season changes the "No heat" / "No cooling" tile and its order.

## Home, section by section
1. **First screen (AeroCore's landing).** The giant ultra-light Geist two-liner sits around the **moving logo** in a depth sandwich: the first line in front of the logo's framed window, the second behind it.
   - The eyebrow gives the trade and town. The subline and "5.0 on Google from 7 reviews" sit bottom-left, and the rating counts up.
   - Call and Book are side by side in the header on desktop, and in a frosted bar at the bottom on phones (one pair per screen).
   - The logo plays its first 62% by itself on load: frost grows into the mark. The text is held back until the real font is in, so nothing jumps.
2. **The opening chapter (pinned, about 8.9 screens).**
   - The logo's frame grows to the full screen while the scroll lights the flame (the rest of the logo film).
   - "Climate Home Solutions / Heating and cooling by Aneudy Tavarez, owner" fades in, then "His work, up close."
   - Then the **reel**: five of his jobs, each film scrubbed by the scroll. Each one is uncovered by the **torch sweep**: a warm light edge sweeps across from the right and uncovers the next film, while the last one steps back and dims.
   - Each job has a true caption, a counter ("02 / 05"), its kind, and the review that fits it.
   - A work-light pool moves to each job's light point.
   - On exit, the reel steps back with rounded corners and fades. The before/after section rises over it, so there is never an empty screen between them.
3. **Before and after.** His `before-after-pipes.jpg` is split into its two halves (`craft-ba-before.jpg` / `craft-ba-after.jpg`) and shown as a drag slider. It works by drag, tap and arrow keys (Home and End too). Touch only takes over on a sideways drag, so the page still scrolls. The line settles from the right as the frame arrives, until you touch it, and the frame is uncovered by a dark veil sliding away.
4. **Pain stage (Shinta, motion unchanged).**
   - It opens on "It usually starts with a house that doesn't feel right."
   - The season's moments drift past: cold slate in heat season, ember in cool season.
   - Relief sweeps in with "Then you call Aneudy."
5. **"What's going on at home?"** (the need picker).
   - It lists the season's top five needs in customers' words, in `research/seasonal-intent.md`'s order.
   - Picking one opens the answer: what Aneudy does (a ledger service), a matching review sentence word for word, a real job photo of that kind (uncovered by the torch), **Book prefilled** (`book/?need=<id>`), Call and Text.
   - The first need is open by default. It works by tap, click and arrow keys (Home and End too).
   - On phones the answer opens right under the row you picked, and the row stays under your finger.
6. **Featured Google review**, revealed word by word (Shinta).
7. **Services (AeroCore's scroller).** "Everything that keeps your home comfortable." The card follows the reader and photos change by the torch sweep. A "Brands in his recent installs" card lists Bryant, Navien, Mitsubishi, Samsung and Bosch (from ledger row 17; never "dealer"). A "See every job" card links to `work/`. The dark band rises over it: "When you can reach him." 6 days, 7 a.m., 2 p.m. Saturday.
8. **Why people choose him (Shinta's folder trays).** These are pushed home like trays on desktop and are tabs on phones. Each tray is a tinted frosted card over a blurred detail of his work (recipe 18):
   - The owner (Paula)
   - Fast (Nora, "He came that day…")
   - Clear quotes (Nora, "His pricing was better…")
   - He stands behind it (I M)
9. **Logo lock (MVN).** The ice half comes from the left and the flame from the right. They lock around Paula's "answered his phone on a Saturday…", then warm light rises.
10. **Where he works.** "Based in New Britain, Connecticut. Not sure we cover your town? Call or text." The Flow satellite map (`../img/r5-map-d.webp`, `r5-map-m.webp` on phones) has his real mark as the pin on New Britain, uncovered by the torch sweep. Two rings play from the pin once when it arrives (pin position from `media/flow/map/r5-map-pins.json`). The map lights the whole state because the ledger has no coverage outline, so the copy makes no claim beyond New Britain.
11. **FAQ** (4 questions), then **footer** (AeroCore's giant wordmark, rising letter by letter, in the season's metal tone).

**Background, top to bottom.** One fixed layer carries the whole background:
- a band of tone drifting with the scroll: night behind the reel, then outside tone to inside tone (cool-to-warm in heat season, warm-to-cool in cool season)
- two light pools at different depths
- baked grain (`craft-grain.png`, static)
- the mark as a faint emblem drifting slower than the page in the need picker and the FAQ

Nothing loops. Nothing is a live filter.

**Reviews (no sentence twice on a page).**
- Seven Google reviews and one Yelp excerpt have to cover the reel, the picker, the trays, the featured review and the lock. Every slot uses a different sentence, and each season's page was checked for repeats.
- Some reviewers appear more than once with different sentences: Paula (owner tray, lock, and in cool season the picker and the featured review), Nora (trays, picker), and I M (reel, trays, picker).
- The service pages repeat whole reviews from the home page. Seven reviews can't stretch to five pages.
- **Ask for fresh Google reviews.** The newest is 5 months old.

## Extra pages
- **`heating/` and `cooling/`.** Each page runs in this order:
  - hero (giant two-liner, one real photo uncovered by the torch, rating)
  - "When it's time to call." (5 signs)
  - "What he does" (6 label/body rows beside one photo)
  - "How a visit goes" (4 folder trays)
  - "Recent heating/cooling jobs" (4 captioned photos)
  - two full Google reviews on a dark card
  - "Good to know" (4 question-first facts from `research/hvac-knowledge.md`, each with its source link; general facts, never claims about the company)
  - 3 questions (FAQPage schema)
  - a closing card with Call and Book prefilled

  No sentence or image is shared between the two pages.
- **`work/`.** The gallery has six kinds in an even picker (6 across on desktop, 3×2 on phones): Boilers 6, Furnaces & ducts 5, AC & condensers 5, Heat pumps 3, Mini splits 3, Before & after 2.
  - Each kind starts with a featured job, then job by job in alternating rows with a position ("02 / 06").
  - "Show all 6 jobs" appears only on Boilers.
  - Each kind ends with an ask: the question, "Rated 5.0 by 7 reviewers on Google.", Call, and Book prefilled for that kind.
  - Before & after items are drag sliders.
  - Every caption was written from the photo (`work/captions.json`).
  - Oscar Quispe's review closes the page.
- **`book/`.** The skill's 5-step flow in this look, labelled as a demo.
  - It reads `?need=` (the site's need ids map to a service and system) and `?season=`.
  - Sample openings follow the real hours: Monday to Friday 7–5 windows, Saturday 7 AM–1 PM windows, Sunday closed.
  - The side card holds the visit summary, rating, hours, call or text, and Rosa's review.
  - On phones the dock offers "Text instead" in place of Book.

## Real media (final, 2026-12-11) and the reel config
Everything film-tied is in `REEL` at the top of `home.js`, tuned to the final films in `../img/films-r5.json` (none provisional):
- **Logo (`r5-logo`, 96 frames, mark on black).** Frames 0–34 (frost filling the outlines) play by themselves on load (`logoAuto` 0.36, 2.6 s). The scroll then lights the bar (around frame 40) and grows the flame (48–72) while the frame grows to the full screen, and the end frame holds his exact mark under "Climate Home Solutions" and the chapter title.
- **Reel, in heat season order** (cool season reverses it, with the heat pump in the middle). Each caption states only what the film shows (`media/flow/jobs-r5.md`, contact sheets `media/flow/sheets/contact-r5-job-*.jpg`). Brands named are only Navien, Bryant and Mitsubishi, as readable in the film.

| Job | Film (source) | Caption | Review sentence |
|---|---|---|---|
| boiler | `r5-job-boiler` (boiler-2) | A Navien wall-hung boiler, piped in copper. | Yabreisy Martinez |
| furnace | `r5-job-furnace` (furnace-1) | A Bryant gas furnace with a new galvanized plenum. | I M (the Bryant install) |
| heat pump | `r5-job-heatpump` (a digital push on heatpump-1, not generated) | A two-fan heat pump behind a protective fence. | Nora Peck |
| mini split | `r5-job-minisplit` (minisplit-1) | A Mitsubishi ductless wall unit in a green room. | Oscar Quispe |
| condensers | `r5-job-condensers` (condensers-1) | Two outdoor condensers, side by side on their pads. | Rosa Hernadez |

- Work-light points (`lamp`) sit on each unit. Timeline `t`: grow 0–1, brand 0.5–1.42, title 1.22–1.5, J0 1.75, D 1.3 screens per job, sweep 0.46, exit 0.6 (8.85 screens in all).
- **Photo dedupe.** The boiler film is made from `r5-job-boiler-2`, so the services card now uses `r5-job-boiler-1`. Its cabinet reads Triangle Tube, which is not in the ledger, so the brand is not named. Gallery and service-page captions were rewritten from `jobs-r5.md`: boiler-2 is a Navien wall-hung boiler (no furnace in frame), and furnaces 1–3 are Bryant. Goodman, LG, Triangle Tube and A.O. Smith are named nowhere. The Instagram Navien photo that is probably the same job as boiler-2 was dropped from the gallery, so Boilers is now 5 jobs.

## Weight (measured)
- **Phone, before scrolling** (WebKit 393×852, 9 s idle, no scroll): **2.42 MB total**. Film frames are 2.17 MB, the logo's WebP base set only. Other images 0.07 MB; CSS, JS and fonts 0.12 MB.
  - The reel's films start loading on the first scroll, and the HD layers wait for it too.
  - Phones no longer pre-load every lazy photo when idle; desktop still does, after 1.5 s.
- **Phone film sets over ~12 MB load every 2nd frame** (`REEL.phoneStride`): condensers HD (16.6 MB, now about 8.3) and heat pump HD (14.7 MB, now about 7.4). Every phone base set is 10.3 MB or less (condensers 10.3, heat pump 9.9, furnace 4.8, boiler 4.1, logo 2.3, mini split 1.2).
- In memory: only the logo (near the start), the job in view and its neighbours are kept; the rest are freed.
- **Desktop, before scrolling:** 7.2 MB (logo 2.36 MB, plus the idle photo pre-load).

## Gate (final media, both seasons)
- **scroll-jank.mjs** (RUNS=2: desktop Chrome, phone Chrome, iPhone WebKit with Reduce Motion), on home (heat and cool), `heating/`, `cooling/`, `work/` and `book/`: **0 layout shifts in all 36 runs**. The worst stall was 42 ms, under the 50 ms limit. Three stalls of 40–42 ms appeared in phone Chrome only: home in cool season at the review, and `cooling/` at the trays in both runs. Every other run had none.
- **idle-survey.mjs**, home in heat and cool season: 0–1 draws/s at 24 of 25 stops in each. The other stop (about 120 draws/s) is the map pin's one-shot rings.
- **Fast down and back** (13 stops): desktop is 0.00% everywhere except the end of the lock (0.75%, the warm handoff tone). The phone maximum is 0.04%.
- **Season switch:** tap/click and keyboard back at 5 scroll positions, desktop and phone, all correct; the scroll was held (phone at the very bottom: −49 px because the page got shorter). `?season=` loads correctly both ways, and `heating/` → Cooling lands on `cooling/`.
- **Route checks** (10 routes including cool and heat variants, × desktop Chrome and phone WebKit): 0 console errors, 0 failed requests, 0 broken images, 0 overflow at 393 px, one H1 each.
  - Visible words: home 663 (cool 666) on desktop and 529 on phones.
- **booktest:** passes on phone and desktop (Saturdays open, Sundays closed).
- **Screenshots** (`d-shot-*`: Chrome 1512×900; `m-shot-*`: WebKit 393×852, Reduce Motion) were retaken with the final media.

## Still open
- **Instagram crops.** The photos not covered by the 12 enhanced stills are `craft-ig-*` crops of his Instagram posts (about 640 px sources upscaled 2×, soft when large). Before & after has only 2 jobs and Heat pumps 3.
- **Not built in this mockup.** No chat agent, `llms.txt`, sitemap or area pages; fonts come from Google Fonts. Not run in the iOS Simulator (per instructions) or on a real phone.
- **Ledger notes.**
  - The ledger says Aneudy is named in 6 of 7 reviews; I count 5. The site says "most".
  - Photo permission is still open.
  - Ask for fresh Google reviews (the newest is 5 months old).
  - The service pages repeat whole reviews from home, because seven reviews can't stretch to five pages.
