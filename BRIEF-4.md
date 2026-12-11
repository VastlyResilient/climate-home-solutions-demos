# Round 4: three new variations built only from what Bobby loved (2026-12-10)

Bobby reviewed the six premium demos on his phone and asked for **3 new variations**: immersive, interactive, professionally done, "100 out of 10", an owner who sees it should think "I never knew this was possible", and a visitor who leaves knowing this company **knows HVAC** ("people only buy from people that know more than them").

**Read first:** `../research/owner-taste-digest.md` section 7 (his exact keep/drop list) and sections 4–5; `BRIEF-PREMIUM.md` (motion grammar, performance and phone rules, gate: all still bind); `~/.claude/skills/cinematic-company-websites/references/scroll-smoothness.md`, `mobile-motion-parity.md`, `owner-iteration-lessons.md`.

**His rule: anything he didn't praise, he doesn't want.** So each variation is assembled from these parts only, plus the HVAC conversion layer, plus the new cinematic chapter and the know-how section. Lift the code of each loved part from its demo (same motion, same feel) and make it belong to one page.

## The loved parts (source → what to carry over exactly)

| # | Part | Source | Keep | Change |
|---|---|---|---|---|
| 1 | **Landing** | `aerocore/` hero | "Warm all winter. Cool all summer." in giant ultra-light Geist, sky-blue gradient warming to sand down the page, the depth sandwich (line in front of the object, line behind), rating + trade + town + Call/Book, the entrance sequence. **His favourite part of all six.** | The object is a **new 4K cut-out**, clean, modern, no rust (per variation, below). |
| 2 | **Pain stage → solution** | `shinta/` | "It usually starts with a house that doesn't feel right." pinned, the messages drifting in ("The house hit the 90s and the A/C quit", "The furnace won't come on", "One room never feels right", "You need a quote fast"), the heat rising, then the cool sweep and **"Then you call Aneudy."** | Restyle to the page's own palette and type (Geist), keep the motion exactly. Drop Shinta's hero card collage and its gold. |
| 3 | **Google review** | `shinta/` | Paula's or Jaime's Google review revealed word by word as you scroll. | Don't use the same review twice on the page. |
| 4 | **Services scroller** | `aerocore/` "Everything that keeps your home comfortable" | The whole sequence: AC, boilers, furnaces, heat pumps, ducts, mini splits, thermostats, repairs, scrolled through with its photo wipe and the dark stats band rising over it. "By far one of the best." Keep it as is. | Photos appear by the variation's image method (below), not a bottom-up shutter. |
| 5 | **Folder tabs** | `shinta/` | The stacked folder tabs (Cooling / Heating / Every room / Repairs style), pushed home like trays. | Use them for the **know-how** section (below), not for services (the scroller already covers services). |
| 6 | **Logo lock + Paula** | `mvn/` | After a short "What it costs", the ice half of his logo slides in from the left, the flame from the right, they lock as "Aneudy Tavarez answered his phone on a Saturday and came the next day on a Sunday morning." grows to full size; warm light rises from the flame into the next section. **He loves this.** | If part 3 uses Paula's review, part 3 switches to Jaime's (`claim-ledger.md`). |
| 7 | **Footer** | `aerocore/` | The giant wordmark footer. | – |
| 8 | **Booking** | `aerocore/book/` | The own 5-step `/book` flow in this look. | – |

**Dropped (do not bring back):** everything from Cortex; MVN's slat/grille shutter; Shinta's hero collage and its colours; AeroCore's crane film with the "Done properly" 01–04 chapters; Orven's bland green room; the fuzzy copper; Iris's cracked wall, thin slanted oval, Instrument Serif and script fonts.

## Three variations, each with its own cinematic chapter (the "3D / scaling / video frames" idea)

| Folder | Name | Hero cut-out | Cinematic chapter (straight after the hero) | Image method (replaces the shutter everywhere on the page) |
|---|---|---|---|---|
| `season/` (G) | **Inside the furnace** | `../img/r4-hero-furnace.png`: a clean, modern high-efficiency furnace with crisp silver plenum, studio-lit | **Scale into the furnace.** Scrolling pushes the cut-out toward you (scale up, 2D transform) until its louvred door fills the screen; the screen then blur-dissolves into the **burners light** film (`r4-burner`), which plays scrubbed. Then **"Follow the air"** (`r4-duct`): the camera travels through clean sheet-metal duct and out through a register into a warm living room. Know-how captions ride each film (see "Know-how"). | **Iris-in:** a rounded-rect window opens from the image's centre (clip-path inset) while the picture settles from 1.06 to 1. |
| `orbit/` (H) | **Around the heat pump** | `../img/r4-hero-heatpump.png`: a premium outdoor heat pump unit, unbranded, studio-lit | **Turntable.** The cut-out hands over to the **orbit** film (`r4-orbit`): the camera circles the heat pump at golden hour as you scroll (3D by video frames). Callouts pin to parts as they come into view (coil, fan, compressor, refrigerant lines) and explain how a heat pump moves heat. Then the **blur chain he loved** (Orven): the **room** film (`r4-room`, a beautiful premium living room, its ductless unit's louver opening) blur-dissolves into **"Where the cold comes from"** (`r4-copper`, copper line with crisp crystalline frost). The blur is drawn into the canvas or a baked pre-blurred still crossfaded with opacity, never a live CSS filter on a big layer. | **Focus pull:** a pre-blurred copy (baked file) crossfades to the sharp image while it settles from 1.04 to 1. |
| `dial/` (I) | **Into the thermostat** | `../img/r4-hero-thermostat.png`: a sleek round thermostat, warm display | **Zoom into the thermostat** (Iris's idea done right). Scrolling scales the thermostat up toward its round display; mid-zoom it hands over (crossfade at a matched framing) to the **thermo** film (`r4-thermo`), which keeps pushing into the display ring on a smooth, flawless plaster wall at dawn. When the ring fills the screen, the **burners light** film (`r4-burner`) appears **through the ring's own circle** (circle clip-path anchored to the ring's centre, growing to full screen) with a soft blur/fade. No ovals, no slant. | **Exposure rise:** the image fades up from deep shadow with a soft light band moving across it (opacity plus a gradient overlay that translates). |

After the cinematic chapter, all three continue in the same loved order: **pain stage → "Then you call Aneudy." → Google review → services scroller → know-how tabs → "What it costs" → logo lock + Paula → more reviews → where we work (map frame) → short FAQ → footer.** You may move "know-how" before the services if it reads better; keep the rest in order.

## Know-how (new, required): teach, so the visitor trusts that this company knows HVAC

- Source: `../research/hvac-knowledge.md` (being written in parallel: plain-language facts, each with a source URL and date). Use only facts from it. Wait for it if it isn't there yet; build the structure first.
- **Two places:** (a) short captions riding the cinematic chapter's films (one fact per moment: what the part does, why it matters to the homeowner); (b) the **folder tabs** section, e.g. "Cooling / Heating / Air & comfort / Upkeep", each tab one clear idea with one number and its source as a small footnote link.
- **Truth:** these are facts about HVAC, not claims about the company. Never say the company does a test, holds a certification or offers a rebate unless `../claim-ledger.json`/`../claim-ledger.md` says so. "A good install starts with..." is fine; "We always do..." is not, unless the ledger backs it.
- Tone: calm expert, plain words, one idea per screen, what the homeowner gets (comfort, lower bills, safety). No jargon walls.

## Look and feel

- **Type:** Geist throughout (his favourite landing uses it); ultra-light for display, regular/medium for UI. No serif, no script, no Fraunces.
- **Palette:** AeroCore's sky-to-sand as the page's spine, dark film chapters, his orange only for Call. One variation may lean cooler, one warmer, but none may use Shinta's gold collage tones.
- **Motion grammar:** as in `BRIEF-PREMIUM.md`. Composed sequences, scrubbed handoffs that reverse cleanly, counters only for true numbers.
- **Words:** home page 550–700 (the know-how adds some). Every line answers "what does the reader get?"
- Every sentence and photo once per page. No AI people as crew or customers (generated rooms may be empty or show no faces).

## Films and stills: build against the manifest

- `../img/films-r4.json` lists each film: frame count `n`, desktop and phone folders, file pattern, and `provisional`. **Read `n` and folder names from the manifest at runtime**; never hard-code counts. The current frames are placeholders (old films copied under the new names) and will be replaced by real 4K-sourced Omni films, and may gain an HD layer (`hd`: `{d, m}` folders of 1920x1080 / 1080x1920 WebP; if present, swap each frame for its HD twin after the base set loads, as `make-film-frames.py` documents).
- Hero cut-outs `../img/r4-hero-*.png` are placeholders too (the old furnace); final ones arrive with the same names. Size and place them by their natural aspect ratio, measured at load.
- Load only the film in view plus the next one (coarse to fine). Snap camera-move films (orbit, duct, thermo push) to the nearest frame; locked-camera films (burner, copper, room) may blend neighbours.

## Hard rules and gate

Everything under "Hard rules" and "Gate before you report" in `BRIEF-PREMIUM.md` binds (performance, phones match desktop, Reduce Motion runs everything, iOS 2D transforms in sticky, truth only, no text band over hero media, no pills on labels, no grey placeholders, don't delete an effect to fix a bug, only your own folder plus new files in `../img/` named `<folder>-*`, don't publish). Report gate numbers, the best 4 screenshots, and what's still placeholder.

Serve from `mockups/` on your own port (G 4711, H 4712, I 4713; check `lsof` first). Write `NOTES.md` in your folder.
