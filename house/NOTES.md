# Variation J, "Your house, this season" (round 5, 2026-12-11)

**Final media pass (2026-12-11, after the coordinator's note):** every round 5 film and still is real and wired; see "Final media pass" below. Earlier sections describe the build; where they differ, the final pass wins.

Served at http://127.0.0.1:4721/house/ (plus `heating/`, `cooling/`, `work/`, `book/`). Brief: `../BRIEF-5.md`, with `../BRIEF-4.md`, `../BRIEF-PREMIUM.md`, `../../research/owner-taste-digest.md` §7–8, `../../research/seasonal-intent.md`, `../../claim-ledger.md`.

Company first and customer first, by season. Geist throughout (200–280 display, 400–650 UI). Orange only on Call. No serif, no pills on labels, no text panel over the hero.

## Files
- `index.html`: the home page. The whole season config (`S.heat`, `S.cool`) and every film-tied number (`PH`, `BEATS`, `GROW_FRAMES`) sit at the top of its script.
- `assets/site.css`, `assets/site.js`: the shared look and engine for all five pages:
  - the season engine, switch, wash and memory;
  - the scrubbed scroll timeline;
  - the film loader for `../img/films-r5.json`;
  - the header, menu and footer moving logo.
- `assets/inner.js` (service pages), `assets/work.js` (gallery), `work/captions.json` (every gallery caption, keyed by photo), `book/needs.js` (deep-link map), `book/book.js` (round 4 flow, unchanged).
- The inner pages are static HTML now. The generator I used lived in the shared scratchpad and was overwritten by another builder. Edit the HTML directly.
- New images: `../img/house-card.jpg` (his business card, from Google), `house-job-*.jpg` (5 Instagram job photos cropped clear of flyer text), `house-grain.png` (grain tile).

## Season engine
- **Which season:** `?season=heat|cool` wins. Otherwise this visit's `sessionStorage` (`chs-season`), otherwise the date (October–April heat, May–September cool). A tiny head script sets it before first paint.
- **The switch:** Heating | Cooling sits in the header on every page and every width (on phones it reads "Heat | Cool"; at 380 px and below it shows a flame and a snowflake). It works by tap, by click, and by keyboard (Tab to it, then the arrow keys).
- **The wash:** a radial temperature wash sweeps from the switch: warm amber into heat, cool aqua into cool. Under it the content swaps, then the wash fades. The section in the middle of the screen keeps its place, and the header mark flickers its flame (heat) or frosts (cool) for about 1.2 s, stepped at 30 fps, then rests.
- **What swaps:**
  - the film set, at the same progress (verified: frame 48 stays frame 48);
  - the headline and subline;
  - the stamp;
  - the review that rides the film;
  - the stage's five messages and its colours: in heating season cold night creeps in and warm relief answers; in cooling season ember heat, then cool relief;
  - the needs and their order;
  - the "Quick" tray quote;
  - the services order;
  - the gallery order on home and on `work/`;
  - the "in detail" card (its link, and its picture, the last frame of the season film);
  - every Book label ("Book a heating visit" / "Book a cooling visit") and every `/book` link's `?season=`.
- **Service pages:** on `heating/` and `cooling/` the switch takes you to the other page behind the same wash.

## Home, in order (words: 802 desktop heat, 812 cool, 623 phone)
1. **First screen:**
   - trade and town;
   - the season headline in AeroCore's giant ultra-light two-liner ("Warm all / winter." or "Cool all / summer.");
   - a one-line subline naming the owner;
   - 5.0 on Google from 7 reviews, counting up;
   - Call and Book side by side in the frosted header, with the switch.
   - The house film sits in a framed "window" beside the text on desktop and below it on phones. Nothing sits over it.
2. **The house film (opening chapter):** the window grows to full screen as you scroll (AeroCore's growing media box), then the film plays from the street to the window and into the room. Jaime Garay's real Google review settles word by word in three beats:
   - "The problem": "My old boiler stopped working suddenly, so I called Aneudy."
   - "The call": "He came the same day…"
   - "The fix": "The next day, he replaced it."
   - In cooling season it is Nora Peck's quote-and-install review.
   - The chapter then steps back (AeroCore's scale-down) onto the stage.
3. **The stage (Shinta, motion kept):** "It usually starts with a house that doesn't feel right." The five seasonal messages drift. The problem layer rises, then relief falls with "Then you call Aneudy."
4. **What's going on at home? (need picker):** five needs in the customer's words, in the order from `seasonal-intent.md`. The first is open by default. Each answer shows:
   - what he does (from ledger services);
   - a real review that fits, with its name;
   - a real job photo of that kind;
   - **Book this visit** (`book/?need=<id>&season=…`, preselected there), Call and Text.

   It is an accordion on phones and a side panel on desktop, and it works by tap or with the arrow keys, Home and End.
5. **Why people choose him (Shinta's folder trays), all true and attributed:**
   - 01 The owner: 6 of 7 reviews name him, with his business card;
   - 02 Quick: the hours, Saturdays 7–2, and a "came that day" quote that swaps by season;
   - 03 Clear quotes: Nora Peck;
   - 04 Done right: I M "stand behind his work", Oscar "detail-oriented", and the five brands seen in his installs (never "dealer").
6. **Services scroller (AeroCore, kept):** "Everything that keeps your home comfortable." It is in seasonal order, and the photo irises in for each row. A side card quotes Rosa. The "Heating / Cooling, in detail" card shows the season film's last frame.
7. **His own jobs:** a dark band rises over the services as they step back. It holds four of his real photos in seasonal order, drifting in depth, and links to `work/`.
8. **What it costs → logo lock (MVN, kept):** the ice and the flame lock around Paula Pressman's Saturday line. Then the season's inside tone rises.
9. **Every review:**
   - 5.0, with all seven Google reviewers, the date as shown, and the job;
   - no sentence repeated from above;
   - hairlines that draw in.
10. **Where we work:** New Britain, CT. Map plate with rings, opened by an iris (Flow map pending, below).
11. **Four questions.**
12. **Footer:**
    - the giant "Climate Home" wordmark rises letter by letter;
    - the moving logo (`r5-logo`) plays scrubbed in the mark beside it;
    - the colour warms or cools with the season.

**Background (temperature light):** one fixed layer, so it is cheap.
- Two season gradients crossfade on the switch, each sliding with scroll from the outside tone (winter dusk blue or summer gold) to the inside tone (warm sand or cool aqua).
- A baked grain tile sits over them.
- The snowflake-and-flame mark is a 4.5% watermark with slow scroll parallax.
- The section photos settle, and a soft light pool drifts behind the picker and the service-page closers.

## Extra pages
- **`heating/`, `cooling/`:** each page has, in order:
  - the inner hero: title beside a window of that season's film, which scrubs from the porch into the room as you scroll;
  - "Sounds familiar?" (5 signs);
  - "What he does" (6 rows);
  - "How a visit goes" folder trays (4, with photos, pushed home on desktop and tabs on phones);
  - three photos of his work of that kind, plus a link into the gallery;
  - two reviews not used on home;
  - "Good to know": 4 facts from `hvac-knowledge.md`, each with its source link. This is the only place expertise appears;
  - two questions of their own;
  - a closing line with Book and "Text a photo of it".

  No sentence is shared with home or with the other service page.
- **`work/`:** the gallery per `work-gallery.md`.
  - 6 kinds in an even grid (6 across on desktop, 3 by 2 on phones), in seasonal order: Boilers 3, Furnaces & ducts 4, AC & condensers 4, Heat pumps 3, Mini splits 3, Before & after 2.
  - Each kind has a featured job, then job by job (01 / N), then the ask: the question, "Rated 5.0 by 7 reviewers on Google.", Call, and Book with that kind preselected.
  - 19 photos, each captioned from what is visible.
  - `?kind=` opens a kind, and the arrow keys move between kinds.
  - When a `r5-job-*` film turns `provisional: false`, the featured photo of that kind becomes the scrubbed film automatically. Placeholders never show.
- **`book/`:** the round 4 five-step flow, in this look.
  - `needs.js` turns `?need=<id>` from home, the gallery and the service pages into the flow's own choices (for example `leak` becomes Repair and Boiler) and shows "You picked…".
  - `?season=` sets the heading ("Book a heating visit." or "Book a cooling visit.").
  - Sample openings stay inside the real hours. It says plainly that it is a demo.

## Reviews: where each sentence is used (no sentence twice on a page in either season)
| Where | Heating season | Cooling season |
|---|---|---|
| Film beats | Jaime Garay, J1–J3 | Nora Peck: quote request, "came that day…24 business hours", install |
| Needs | J4, I M (boiler leak), Yabreisy (new system), Dontay S. (Yelp), Oscar ("solved all the problems") | Paula ("promptly diagnosed and fixed"), Dontay S., I M (Bryant install), Oscar, Yabreisy ("excellent, professional and efficient") |
| Tray 02 | Nora ("came that day…") | Jaime ("came the same day… replaced it") |
| Tray 03 / 04 | Nora ("pricing was better"), I M ("stand behind"), Oscar ("detail-oriented") | same |
| Services card | Rosa | Rosa |
| Logo lock | Paula, the Saturday line | same |

- Some reviewers appear twice on a page, in different sentences: Jaime in heating season, Nora in cooling season. A strict "one reviewer once" rule is impossible with seven reviews and this many places that need proof.
- The duplicate-sentence scan finds only the stage's aria-hidden visual twin line.

## Truth notes
- Everything comes from `claim-ledger.md`. There are no prices, response times, 24/7, licence, years, warranty, dealer status, rebates or towns beyond New Britain.
- "6 of 7" is ledger row 6.
- The brands are row 17, "in his recent installs".
- The hours are row 7.
- The Yelp excerpt (Dontay S.) is the ledger's MapQuest-feed excerpt, labelled "Yelp review".
- Generated scenes (the house films, the room still) are never captioned as his jobs.

## Final media pass (2026-12-11)
- **Films, all real (`films-r5.json`, none provisional):**
  - **Winter house:** beats tuned to street 0–40, porch and window 44–85, through the glass into the room 87–119.
  - **Summer house:** beats re-timed in `BEATS.cool` ([0.03–0.25], [0.34–0.66], [0.72–0.98]). Its small jump near frames 34–36 is passed in a sliver of scroll (`FRAME_MAP.cool`: scroll 0.26–0.30 covers frames 31–41) with no caption on it.
  - **`r5-logo`:** plays in the footer mark, scrubbed as the footer arrives, with the mark's band fitted on black.
  - **`r5-job-*`:** the featured job of each kind in `work/` becomes its film as it passes (boiler, furnace, condensers, mini split, heat pump). The featured photo is the still each film starts from.
- **Enhanced stills (`r5-job-*.webp`):** used everywhere the same job appears on home, heating, cooling and work. Captions follow `../../media/flow/jobs-r5.md` (visible content only; brands only Navien, Bryant, Mitsubishi, Samsung, Bosch; LG, Triangle Tube and A.O. Smith are not named).
  - I made 1200 px copies (`../img/house-r5-job-*-1200.webp`), served by `srcset` with the 2400 px originals for large, sharp frames.
  - `house-job-mitsubishi-indoor.jpg` was dropped: it is the same job as `r5-job-minisplit-1`.
  - The jobs that were not enhanced keep their originals: furnace plenum, the Bryant on gravel, the condenser on its pad, the Bosch outdoor unit, and the two before/afters.
  - Gallery counts: Boilers 3, Furnaces & ducts 4, AC & condensers 4, Heat pumps 2, Mini splits 3, Before & after 2 = 18.
- **Truth fixes (he has a small team):**
  - The sublines read "… repaired or replaced. Owner-run by Aneudy Tavarez."
  - Every "he does / he checks / himself / his install" line became company voice: "How it gets fixed", "What gets done", "Someone comes to see it", "The whole system gets checked", "Our work", "we have installed".
  - Quotes in customers' own words stay as written.
  - "Then you call Aneudy." stays.
- **Map:** `r5-map-{d,m}.webp`, his mark as the pin on New Britain. Caption: "Based in New Britain, Connecticut. Not sure we cover your town? Call or text." The alt text says only that the company is based there, with no statewide coverage claim.
- **Weight on a phone before any scroll** (WebKit 393, measured):

  | Page | Total | Film frames | Images |
  |---|---|---|---|
  | Home, heating | 1.32 MB | 0.84 MB (17 frames) | 0.31 MB |
  | Home, cooling | 1.69 MB | 1.06 MB | 0.46 MB |
  | heating/ | 1.62 MB | | |
  | cooling/ | 1.84 MB | | |
  | work/ | 1.71 MB | | |

  It was 7.0 MB before, because every photo was decoded at load. Now:
  - Films load a coarse set (first, last, every 8th frame) until the visitor scrolls.
  - Photos load about two screens ahead of the reader (IntersectionObserver, 1800 px).
  - Phones take every 2nd frame of the job films (the condensers set is 16 MB) and skip their HD layer and the logo's.
  - The house films' phone sets are 6–7.5 MB base and 9–12 MB HD, so they load in full once scrolling starts.

## Gate (final pass, 2026-12-11, port 4721, all media real)
- **scroll-jank.mjs, RUNS=2** (desktop Chrome, phone Chrome, WebKit iPhone with Reduce Motion), on 8 URLs: home heat, home cool, heating, cooling, work heat, work cool, book heat, book cool.
  - 0 layout shifts in all 48 runs.
  - Stalls: one gap of 41 ms (home heat, desktop run 1, at the hero). Everything else had no gap over 40 ms. The limit is 50 ms.
- **idle-survey:** 0 draws/s at every rest stop: home heat 23, home cool 23, heating 9, cooling 9, work 4, book 1.
- **Fast down and back:**
  - home heat desktop: worst 0.19%;
  - home cool desktop: worst 0.09%;
  - home cool phone: 0.0%, except one stop at 4.4%. That stop is the street frame: the HD layer arrived between the two shots, which looks identical side by side and is not a stuck reveal.
- **Sweep** (5 pages × 2 seasons × Chrome 1512, 393 and 360, and WebKit 393): 40 of 40 clean. 0 console errors, 0 failed requests, 0 overflow, 0 broken images, one H1, no input under 16px.
- **Season switch:**
  - tap and keyboard both ways at 5 scroll positions, desktop and phone, all correct;
  - `?season=` overrides and `sessionStorage` remembers;
  - the service pages swap to each other;
  - the work page reorders its kinds.
  - Mid-film the film stays at the same scroll progress. The frame number differs slightly (63 → 60) because the summer playhead hurries past its jump.
- **booktest.mjs** (phone and desktop): blocks an empty step, shows the urgent note, 11 open days with Saturdays open, 6 review rows, demo confirmation shown, no overflow and no errors.
- **Deep links:** all correct, including the home picker → `/book` (Repair / Boiler).
- **Words on home:** 795 (heat) and 810 (cool) on desktop. The only duplicate sentence is the stage's aria-hidden visual twin.

## Still open
- **Thin kinds:** Heat pumps (2) and Before & after (2) are below the gallery's 3. More of his photos are needed.
- **Photo reuse:** home and the service pages share some jobs. Each page uses each photo once, but there are only about 18 distinct jobs.
- **Not done here:** the chat agent; the iOS Simulator (per instructions); a real-phone check. Photo permission and the team size (ledger row 18) still need the owner.
