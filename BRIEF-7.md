# Round 7: the season site, immersive units and a new landing (2026-12-11)

Bobby on round 6 (`season/`, `season/units/`):
- **Units page:** "It's very static, and almost like image frames. I'd like it to look like an **immersive 3D model per unit**: as I swipe down, it **opens up gradually with a 3D look**, with the **units functioning inside**. It should be **controllable with swipes**. Do this with all units."
- **Landing:** "Generate **new images for the landing page unit**. The system looks nice, but have it where I can **zoom into a compartment of the system that opens up the next point in a creative way**. Not just carelessly swiping and seeing the sides of the machine." (= the round 6 arrival orbit is out.)
- "**Generate 3 videos of the landing screen**" = three opening options for him to choose from.

Media: `../media/flow/MEDIA-7.md` (films land in `img/films-r7.json`, provisional first). Keep everything else from round 6 as it is (BRIEF-6, season/NOTES.md "Round 6").

## Landing (season/index.html, chapter 2 "arrival")
- New hero unit (`r7-hero` cut-out + backdrop) replaces `r4-hero-furnace` on the landing; same AeroCore sandwich layout, same title, rating, header.
- Scroll plays **one of three opening films**, chosen by `?open=a|b|c` (default `a`), each starting on the exact landing frame and pushing into one compartment that opens into the next point — a bright, calm room of the home it serves, where the company intro ("Heating and cooling, run by its owner." + its two lines) appears on the calm side of the frame (never on a panel). Then the existing step-back into the pain stage.
  - **a — The door:** push to the lower door; it swings open on its hinge toward you; warm light inside; through it into a bright winter living room.
  - **b — The control window:** push to the small lit control window; the panel opens; the status light pulses; the camera follows the thermostat wire up and out at the wall thermostat of a bright living room.
  - **c — The unfolding cabinet:** the cabinet panels unfold outward in 3D like a precise product reveal; the blower spins up; the camera rises with the warm air through the top and out of a floor register into a bright living room.
- The film glides with the scroll (no steps, no freeze). Phones: same film, 9:16 window of the 4K.
- The published index gets a small note for Bobby with the three links (`season/?open=a`, `?open=b`, `?open=c`).

## Units page (season/units/)
Per unit (furnace, boiler, heat pump, mini split), the pinned stage becomes an immersive 3D piece built from two films:
1. **Open** (`r7-u-<unit>-open`, scrubbed by vertical swipe/scroll): the camera eases around the unit (~30–40°) while its cabinet **opens in depth** (doors swing on hinges, panels lift and slide back in 3D, not flat sideways), revealing the inside, which **starts working** (furnace: burners light blue, blower spins; boiler: burner fires, pump turns; heat pump: fan spins, coil sweats/frosts; mini split: blower wheel spins, louvre swings).
2. **Look around** (`r7-u-<unit>-orbit`, start = the open film's end): the opened, working unit as the camera orbits further. It continues the scroll, and on the stage you can **drag left/right (swipe sideways)** to turn it either way within this film (touch-action: pan-y so vertical scroll still works; pointer drag on desktop; momentum with easing; snaps nowhere).
- Callouts (hairline leader + name + one line, no rings) appear at the end of "open" from `r7-u-<unit>-parts.json` and fade while orbiting.
- A quiet "Swipe up to open · drag to turn" hint that disappears after first use.
- Content blocks below each stage stay (how it works, what to look for, sounds, safety, close).
- Keep all gates: no stall > 50 ms, 0 layout shifts, idle 0 draws/s (nothing autoplays off-screen), Reduce Motion runs everything, WebKit 393 + Chrome 1512, 0 errors.
